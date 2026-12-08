/**
 * english_helper — 미국식 영어 발음기호표 데이터 (총 23종: 모음 14, 자음 9)
 * - symbol, korean, example: 첨부된 미국식 영어 발음기호표 원문 기준
 * - extraWords: 같은 음가를 비교 청취할 수 있는 추가 영단어 2개
 * - soundPrompt: Web Speech API(en-US)가 스펠링으로 오독하지 않고
 *   모음 자체 소리 / 자음 대표 소리를 가장 자연스럽게 재생하도록 설계한 발음 프롬프트
 * - searchKeys: 특수기호를 키보드로 치기 어려울 때 닮은 알파벳·한글·단어로 즉시 찾는 키워드
 */

window.IPA_DATA = [
  // ==================== 모음 (14개) ====================
  {
    id: 'v-e',
    type: 'vowel',
    symbol: 'e, ɛ',
    korean: '에',
    example: { word: 'bed', korean: '베드' },
    extraWords: ['pen', 'red'],
    soundPrompt: 'eh',
    soundRate: 0.9,
    searchKeys: ['e', 'ɛ', '3', '에', 'bed', '베드', 'pen', 'red']
  },
  {
    id: 'v-ae',
    type: 'vowel',
    symbol: 'æ',
    korean: '애',
    example: { word: 'cat', korean: '캣' },
    extraWords: ['apple', 'hat'],
    soundPrompt: 'aah',
    soundRate: 0.9,
    searchKeys: ['æ', 'ae', 'a', 'e', '애', 'cat', '캣', 'apple', 'hat']
  },
  {
    id: 'v-wedge',
    type: 'vowel',
    symbol: 'ʌ',
    korean: '어',
    example: { word: 'cup', korean: '컵' },
    extraWords: ['sun', 'bus'],
    soundPrompt: 'uh',
    soundRate: 0.95,
    searchKeys: ['ʌ', 'v', '^', 'a', 'u', '어', 'cup', '컵', 'sun', 'bus']
  },
  {
    id: 'v-open-o',
    type: 'vowel',
    symbol: 'ɔː, ɔ',
    korean: '오',
    example: { word: 'all', korean: '올' },
    extraWords: ['ball', 'talk'],
    soundPrompt: 'aw',
    soundRate: 0.85,
    searchKeys: ['ɔ', 'ɔː', 'c', 'o', '오', 'all', '올', 'ball', 'talk']
  },
  {
    id: 'v-upsilon',
    type: 'vowel',
    symbol: 'ʊ',
    korean: '우',
    example: { word: 'book', korean: '북' },
    extraWords: ['good', 'foot'],
    soundPrompt: 'ooh',
    soundRate: 1.15,
    searchKeys: ['ʊ', 'u', 'v', '우', 'book', '북', 'good', 'foot']
  },
  {
    id: 'v-u-long',
    type: 'vowel',
    symbol: 'uː, u',
    korean: '우',
    example: { word: 'food', korean: '푸드' },
    extraWords: ['moon', 'blue'],
    soundPrompt: 'ooh',
    soundRate: 0.8,
    searchKeys: ['u', 'uː', 'oo', '우', 'food', '푸드', 'moon', 'blue']
  },
  {
    id: 'v-schwa',
    type: 'vowel',
    symbol: 'ə',
    korean: '어',
    example: { word: 'about', korean: '어바웃' },
    extraWords: ['banana', 'sofa'],
    soundPrompt: 'uh',
    soundRate: 1.1,
    searchKeys: ['ə', 'e', 'a', '어', '슈와', 'schwa', 'about', '어바웃', 'banana', 'sofa']
  },
  {
    id: 'v-er-stressed',
    type: 'vowel',
    symbol: 'ɜːr, ɝ',
    korean: '얼',
    example: { word: 'bird', korean: '벌드' },
    extraWords: ['work', 'girl'],
    soundPrompt: 'er',
    soundRate: 0.85,
    searchKeys: ['ɜːr', 'ɝ', '3', 'er', 'ir', 'ur', 'r', '얼', 'bird', '벌드', 'work', 'girl']
  },
  {
    id: 'v-er-unstressed',
    type: 'vowel',
    symbol: 'ər, ɚ',
    korean: '어(ㄹ)',
    example: { word: 'teacher', korean: '티처(ㄹ)' },
    extraWords: ['water', 'mother'],
    soundPrompt: 'er',
    soundRate: 1.1,
    searchKeys: ['ər', 'ɚ', 'er', 'e', 'r', '어', '어ㄹ', 'teacher', '티처', 'water', 'mother']
  },
  {
    id: 'v-ei',
    type: 'vowel',
    symbol: 'eɪ',
    korean: '에이',
    example: { word: 'day', korean: '데이' },
    extraWords: ['make', 'rain'],
    soundPrompt: 'ay',
    soundRate: 0.9,
    searchKeys: ['eɪ', 'ei', 'ey', 'ay', 'e', 'i', '에이', 'day', '데이', 'make', 'rain']
  },
  {
    id: 'v-ai',
    type: 'vowel',
    symbol: 'aɪ',
    korean: '아이',
    example: { word: 'time', korean: '타임' },
    extraWords: ['like', 'sky'],
    soundPrompt: 'eye',
    soundRate: 0.9,
    searchKeys: ['aɪ', 'ai', 'a', 'i', '아이', 'time', '타임', 'like', 'sky']
  },
  {
    id: 'v-oi',
    type: 'vowel',
    symbol: 'ɔɪ',
    korean: '오이',
    example: { word: 'boy', korean: '보이' },
    extraWords: ['toy', 'coin'],
    soundPrompt: 'oy',
    soundRate: 0.9,
    searchKeys: ['ɔɪ', 'oi', 'oy', 'c', 'o', 'i', '오이', 'boy', '보이', 'toy', 'coin']
  },
  {
    id: 'v-au',
    type: 'vowel',
    symbol: 'aʊ',
    korean: '아우',
    example: { word: 'now', korean: '나우' },
    extraWords: ['house', 'cloud'],
    soundPrompt: 'ow',
    soundRate: 0.9,
    searchKeys: ['aʊ', 'au', 'aw', 'ow', 'a', 'u', '아우', 'now', '나우', 'house', 'cloud']
  },
  {
    id: 'v-ou',
    type: 'vowel',
    symbol: 'oʊ',
    korean: '오우',
    example: { word: 'go', korean: '고우' },
    extraWords: ['home', 'snow'],
    soundPrompt: 'oh',
    soundRate: 0.9,
    searchKeys: ['oʊ', 'ou', 'ow', 'o', 'u', '오우', 'go', '고우', 'home', 'snow']
  },

  // ==================== 자음 (9개) ====================
  {
    id: 'c-theta',
    type: 'consonant',
    symbol: 'θ',
    korean: 'ㅆ',
    example: { word: 'think', korean: '씽크' },
    extraWords: ['thank', 'mouth'],
    soundPrompt: 'thah',
    soundRate: 0.9,
    searchKeys: ['θ', 'th', 'o', '0', 'ㅆ', '번데기', 'think', '씽크', 'thank', 'mouth']
  },
  {
    id: 'c-eth',
    type: 'consonant',
    symbol: 'ð',
    korean: 'ㄷ',
    example: { word: 'this', korean: '디스' },
    extraWords: ['that', 'mother'],
    soundPrompt: 'the',
    soundRate: 0.9,
    searchKeys: ['ð', 'th', 'd', '6', 'ㄷ', '돼지꼬리', 'this', '디스', 'that', 'mother']
  },
  {
    id: 'c-z',
    type: 'consonant',
    symbol: 'z',
    korean: '즈',
    example: { word: 'zoo', korean: '주' },
    extraWords: ['zero', 'music'],
    soundPrompt: 'zuh',
    soundRate: 0.9,
    searchKeys: ['z', '즈', '주', 'zoo', 'zero', 'music']
  },
  {
    id: 'c-esh',
    type: 'consonant',
    symbol: 'ʃ',
    korean: '쉬',
    example: { word: 'she', korean: '쉬' },
    extraWords: ['shop', 'fish'],
    soundPrompt: 'shh',
    soundRate: 0.9,
    searchKeys: ['ʃ', 'sh', 's', 'f', '쉬', '적분', 'she', 'shop', 'fish']
  },
  {
    id: 'c-ezh',
    type: 'consonant',
    symbol: 'ʒ',
    korean: 'ㅈ',
    example: { word: 'vision', korean: '비전' },
    extraWords: ['measure', 'treasure'],
    soundPrompt: 'zhuh',
    soundRate: 0.9,
    searchKeys: ['ʒ', 'zh', 'z', '3', 'ㅈ', 'vision', '비전', 'measure', 'treasure']
  },
  {
    id: 'c-tsh',
    type: 'consonant',
    symbol: 'tʃ',
    korean: 'ㅊ',
    example: { word: 'chair', korean: '체어' },
    extraWords: ['watch', 'cheese'],
    soundPrompt: 'chuh',
    soundRate: 0.9,
    searchKeys: ['tʃ', 'ch', 'ts', 't', 's', 'ㅊ', 'chair', '체어', 'watch', 'cheese']
  },
  {
    id: 'c-dzh',
    type: 'consonant',
    symbol: 'dʒ',
    korean: 'ㅈ',
    example: { word: 'juice', korean: '주스' },
    extraWords: ['job', 'orange'],
    soundPrompt: 'juh',
    soundRate: 0.9,
    searchKeys: ['dʒ', 'dz', 'j', 'd', '3', 'g', 'ㅈ', 'juice', '주스', 'job', 'orange']
  },
  {
    id: 'c-eng',
    type: 'consonant',
    symbol: 'ŋ',
    korean: 'ㅇ',
    example: { word: 'sing', korean: '싱' },
    extraWords: ['king', 'ring'],
    soundPrompt: 'ung',
    soundRate: 0.9,
    searchKeys: ['ŋ', 'ng', 'n', 'g', 'ㅇ', 'sing', '싱', 'king', 'ring']
  },
  {
    id: 'c-j',
    type: 'consonant',
    symbol: 'j',
    korean: '이, 야',
    example: { word: 'yes', korean: '예스' },
    extraWords: ['yellow', 'you'],
    soundPrompt: 'yuh',
    soundRate: 0.9,
    searchKeys: ['j', 'y', '이', '야', '예', 'yes', '예스', 'yellow', 'you']
  }
];
