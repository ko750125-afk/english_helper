(function () {
  'use strict';
  const IPA_DATA = window.IPA_DATA || [];

  const STORAGE_KEYS = {
    RECENT_WORDS: 'pronounce_recent_words',
    RATE: 'pronounce_rate_v1'
  };

  const MAX_RECENT_WORDS = 6;

  const state = {
    filter: 'vowel',
    rate: 0.7,
    voices: [],
    recentWords: [],
    activeUtterance: null,
    activeAudio: null,
    playingResetTimer: null,
    toastTimer: null
  };

  const dom = {
    ipaGrid: document.getElementById('ipaGrid'),
    ttsWarning: document.getElementById('ttsWarning'),
    tabs: document.querySelectorAll('.tab-btn'),
    speedBtns: document.querySelectorAll('.speed-btn'),
    wordForm: document.getElementById('wordForm'),
    wordInput: document.getElementById('wordInput'),
    clearWordBtn: document.getElementById('clearWordBtn'),
    recentWordsWrap: document.getElementById('recentWordsWrap'),
    recentWordsList: document.getElementById('recentWordsList'),
    toast: document.getElementById('toast')
  };

  const SPEAKER_SVG = `
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
    </svg>
  `;

  function init() {
    loadPreferences();
    checkSpeechSupport();
    bindEvents();
    renderRecentWords();
    renderGrid();
  }

  function loadPreferences() {
    try {
      const savedRate = parseFloat(localStorage.getItem(STORAGE_KEYS.RATE));
      if (savedRate === 0.7 || savedRate === 1.0) {
        state.rate = savedRate;
      }
      updateSpeedUI();

      const savedRecent = JSON.parse(localStorage.getItem(STORAGE_KEYS.RECENT_WORDS) || '[]');
      if (Array.isArray(savedRecent)) {
        state.recentWords = savedRecent.slice(0, MAX_RECENT_WORDS);
      }
    } catch {
      // localStorage 접근 불가 환경 무시
    }
  }

  /* ==================== Web Speech API (en-US 자동 우선) ==================== */
  function checkSpeechSupport() {
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      dom.ttsWarning.hidden = false;
      return;
    }

    populateVoices();
    if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
      window.speechSynthesis.onvoiceschanged = populateVoices;
    }
  }

  function scoreEnglishVoice(voice) {
    const lang = (voice.lang || '').toLowerCase();
    const name = (voice.name || '').toLowerCase();
    let score = 0;

    if (lang === 'en-us' || lang === 'en_us') score += 100;
    else if (lang.startsWith('en-')) score += 40;
    else if (lang === 'en') score += 30;
    else return -1;

    if (name.includes('natural')) score += 35;
    if (name.includes('google us english')) score += 30;
    if (name.includes('samantha') || name.includes('aria') || name.includes('jenny') || name.includes('ava')) score += 25;
    if (name.includes('enhanced') || name.includes('premium')) score += 20;
    if (voice.default && lang.startsWith('en')) score += 10;

    return score;
  }

  function populateVoices() {
    const allVoices = window.speechSynthesis.getVoices() || [];
    state.voices = allVoices
      .map((voice) => ({ voice, score: scoreEnglishVoice(voice) }))
      .filter((item) => item.score >= 0)
      .sort((a, b) => b.score - a.score)
      .map((item) => item.voice);
  }

  function getSelectedVoice() {
    return state.voices.length > 0 ? state.voices[0] : null;
  }

  function clearPlayingHighlights() {
    document.querySelectorAll('.is-playing').forEach((el) => el.classList.remove('is-playing'));
    document.querySelectorAll('.is-card-playing').forEach((el) => el.classList.remove('is-card-playing'));
    if (state.playingResetTimer) {
      clearTimeout(state.playingResetTimer);
      state.playingResetTimer = null;
    }
  }

  function stopAllAudio() {
    if (state.activeAudio) {
      try {
        state.activeAudio.pause();
        state.activeAudio.currentTime = 0;
      } catch {
        // 무시
      }
      state.activeAudio = null;
    }
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // 일부 모바일 브라우저 예외 방어
      }
    }
    state.activeUtterance = null;
    clearPlayingHighlights();
  }

  function playAudioFile(src, options = {}) {
    const { triggerEl = null, cardEl = null, label = '', fallbackText = '', rateMultiplier = 1.0 } = options;

    stopAllAudio();

    const audio = new Audio(src);
    audio.playbackRate = state.rate < 1 ? 0.82 : 1.0;

    if (triggerEl) triggerEl.classList.add('is-playing');
    if (cardEl) cardEl.classList.add('is-card-playing');
    if (label) showToast(label);

    const onFinish = () => {
      if (state.activeAudio === audio) {
        clearPlayingHighlights();
        state.activeAudio = null;
      }
    };

    audio.addEventListener('ended', onFinish, { once: true });
    audio.addEventListener(
      'error',
      () => {
        onFinish();
        if (fallbackText) {
          speakText(fallbackText, { rateMultiplier, triggerEl, cardEl, label });
        }
      },
      { once: true }
    );

    state.activeAudio = audio;
    state.playingResetTimer = setTimeout(onFinish, 4500);

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        onFinish();
        if (fallbackText) {
          speakText(fallbackText, { rateMultiplier, triggerEl, cardEl, label });
        }
      });
    }
  }

  function speakText(text, options = {}) {
    const cleanText = (text || '').trim();
    if (!cleanText) return;

    if (!('speechSynthesis' in window)) {
      showToast('이 브라우저에서는 음성 지원이 불가능합니다.');
      return;
    }

    const { rateMultiplier = 1.0, triggerEl = null, cardEl = null, label = '' } = options;

    stopAllAudio();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'en-US';
    utterance.pitch = 1.0;

    const finalRate = Math.min(1.25, Math.max(0.5, state.rate * rateMultiplier));
    utterance.rate = finalRate;

    const voice = getSelectedVoice();
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang || 'en-US';
    }

    if (triggerEl) triggerEl.classList.add('is-playing');
    if (cardEl) cardEl.classList.add('is-card-playing');
    if (label) showToast(label);

    const onFinish = () => {
      if (state.activeUtterance === utterance) {
        clearPlayingHighlights();
        state.activeUtterance = null;
      }
    };

    utterance.onend = onFinish;
    utterance.onerror = onFinish;

    const fallbackMs = Math.max(1500, Math.min(6000, cleanText.length * 160 + 1200));
    state.playingResetTimer = setTimeout(onFinish, fallbackMs);

    state.activeUtterance = utterance;
    window.speechSynthesis.speak(utterance);
  }

  /* ==================== 영단어 직접 입력 & 최근 기록 ==================== */
  function handleWordSubmit(event) {
    event.preventDefault();
    const raw = dom.wordInput.value.trim();
    if (!raw) {
      showToast('영단어를 입력해 주세요.');
      dom.wordInput.focus();
      return;
    }

    speakText(raw, { label: raw });
    saveRecentWord(raw);
  }

  function saveRecentWord(word) {
    const normalized = word.trim();
    if (!normalized) return;

    state.recentWords = [
      normalized,
      ...state.recentWords.filter((item) => item.toLowerCase() !== normalized.toLowerCase())
    ].slice(0, MAX_RECENT_WORDS);

    try {
      localStorage.setItem(STORAGE_KEYS.RECENT_WORDS, JSON.stringify(state.recentWords));
    } catch {
      // 무시
    }
    renderRecentWords();
  }

  function renderRecentWords() {
    if (state.recentWords.length === 0) {
      dom.recentWordsWrap.hidden = true;
      dom.recentWordsList.innerHTML = '';
      return;
    }

    dom.recentWordsWrap.hidden = false;
    dom.recentWordsList.innerHTML = '';

    state.recentWords.forEach((word) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'recent-chip';
      chip.textContent = word;
      chip.addEventListener('click', () => {
        dom.wordInput.value = word;
        dom.clearWordBtn.hidden = false;
        speakText(word, { triggerEl: chip, label: word });
      });
      dom.recentWordsList.appendChild(chip);
    });
  }

  /* ==================== 발음기호 그리드 렌더링 ==================== */
  function renderGrid() {
    const items = IPA_DATA.filter((item) => item.type === state.filter);
    dom.ipaGrid.innerHTML = '';

    const fragment = document.createDocumentFragment();

    items.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'ipa-card';
      card.dataset.id = item.id;
      card.dataset.type = item.type;

      const symbolBtn = document.createElement('button');
      symbolBtn.type = 'button';
      symbolBtn.className = 'symbol-trigger';
      const typeLabel = item.type === 'vowel' ? '모음' : '자음';
      symbolBtn.setAttribute('aria-label', `${typeLabel} ${item.symbol} (${item.korean}) 소리 듣기`);

      symbolBtn.innerHTML = `
        <div class="card-meta">
          <span class="type-badge ${item.type}">${typeLabel}</span>
          <span class="sound-indicator">${SPEAKER_SVG}</span>
        </div>
        <div class="symbol-main">
          <span class="ipa-symbol">${item.symbol}</span>
          <span class="korean-sound">${item.korean}</span>
        </div>
      `;

      symbolBtn.addEventListener('click', () => {
        playAudioFile(`./audio/${item.id}.mp3?v=8`, {
          triggerEl: symbolBtn,
          cardEl: card,
          label: `[${item.symbol}] ${item.korean}`,
          fallbackText: item.soundPrompt,
          rateMultiplier: item.soundRate || 1.0
        });
      });

      const wordsArea = document.createElement('div');
      wordsArea.className = 'words-area';

      const exampleBtn = document.createElement('button');
      exampleBtn.type = 'button';
      exampleBtn.className = 'example-word-btn';
      exampleBtn.setAttribute('aria-label', `${item.example.word} 발음 듣기`);
      exampleBtn.innerHTML = `
        <span class="example-en">${item.example.word}</span>
        <span class="example-ko">${item.example.korean}</span>
      `;
      exampleBtn.addEventListener('click', () => {
        const w = item.example.word.toLowerCase();
        playAudioFile(`./audio/words/${encodeURIComponent(w)}.mp3?v=9`, {
          triggerEl: exampleBtn,
          cardEl: card,
          label: item.example.word,
          fallbackText: item.example.word
        });
      });

      const extraRow = document.createElement('div');
      extraRow.className = 'extra-words-row';

      item.extraWords.forEach((word) => {
        const extraBtn = document.createElement('button');
        extraBtn.type = 'button';
        extraBtn.className = 'extra-word-btn';
        extraBtn.textContent = word;
        extraBtn.setAttribute('aria-label', `${word} 발음 듣기`);
        extraBtn.addEventListener('click', () => {
          const w = word.toLowerCase();
          playAudioFile(`./audio/words/${encodeURIComponent(w)}.mp3?v=9`, {
            triggerEl: extraBtn,
            cardEl: card,
            label: word,
            fallbackText: word
          });
        });
        extraRow.appendChild(extraBtn);
      });

      wordsArea.appendChild(exampleBtn);
      wordsArea.appendChild(extraRow);

      card.appendChild(symbolBtn);
      card.appendChild(wordsArea);
      fragment.appendChild(card);
    });

    dom.ipaGrid.appendChild(fragment);
  }

  /* ==================== 이벤트 바인딩 ==================== */
  function updateSpeedUI() {
    dom.speedBtns.forEach((btn) => {
      const rate = parseFloat(btn.dataset.rate);
      const active = rate === state.rate;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function showToast(message) {
    dom.toast.textContent = message;
    dom.toast.hidden = false;
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      dom.toast.hidden = true;
    }, 1400);
  }

  function bindEvents() {
    dom.wordForm.addEventListener('submit', handleWordSubmit);
    dom.wordInput.addEventListener('input', () => {
      dom.clearWordBtn.hidden = dom.wordInput.value.length === 0;
    });
    dom.clearWordBtn.addEventListener('click', () => {
      dom.wordInput.value = '';
      dom.clearWordBtn.hidden = true;
      dom.wordInput.focus();
    });

    dom.speedBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextRate = parseFloat(btn.dataset.rate);
        state.rate = nextRate;
        updateSpeedUI();
        try {
          localStorage.setItem(STORAGE_KEYS.RATE, String(nextRate));
        } catch {
          // 무시
        }
        showToast(nextRate < 1 ? '천천히' : '보통');
      });
    });

    dom.tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        state.filter = tab.dataset.filter;
        dom.tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        renderGrid();
      });
    });
  }

  init();
})();
