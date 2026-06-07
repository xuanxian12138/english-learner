/**
 * IPA 音标数据 — 44 个音标符号，按分类整理
 * 发音：点击播放在单词中提取该音标的典型发音
 * 通过 TTS 朗读包含该音标的示例单词来实现间接的「音标发音」
 *
 * 实际上直接读音标符号本身浏览器 TTS 无法准确发音，
 * 更好的方案是用真人预录 .ogg 文件。如果 assets/phonemes/ 下有对应文件则用 .ogg，
 * 否则 fallback 用 TTS 读示例单词。
 */

export const phoneticsData = [
  {
    category: '长元音 Long Vowels',
    phonemes: [
      { symbol: 'iː', example: 'see',    sound: '/iː/',  audio: 'assets/phonemes/iː.ogg' },
      { symbol: 'ɜː', example: 'bird',   sound: '/ɜː/',  audio: 'assets/phonemes/ɜː.ogg' },
      { symbol: 'ɔː', example: 'door',   sound: '/ɔː/',  audio: 'assets/phonemes/ɔː.ogg' },
      { symbol: 'uː', example: 'blue',   sound: '/uː/',  audio: 'assets/phonemes/uː.ogg' },
      { symbol: 'ɑː', example: 'car',    sound: '/ɑː/',  audio: 'assets/phonemes/ɑː.ogg' },
    ],
  },
  {
    category: '短元音 Short Vowels',
    phonemes: [
      { symbol: 'ɪ', example: 'big',     sound: '/ɪ/',  audio: 'assets/phonemes/ɪ.ogg' },
      { symbol: 'e', example: 'bed',     sound: '/e/',  audio: 'assets/phonemes/e.ogg' },
      { symbol: 'æ', example: 'cat',     sound: '/æ/',  audio: 'assets/phonemes/æ.ogg' },
      { symbol: 'ʌ', example: 'cup',     sound: '/ʌ/',  audio: 'assets/phonemes/ʌ.ogg' },
      { symbol: 'ɒ', example: 'hot',     sound: '/ɒ/',  audio: 'assets/phonemes/ɒ.ogg' },
      { symbol: 'ʊ', example: 'book',    sound: '/ʊ/',  audio: 'assets/phonemes/ʊ.ogg' },
      { symbol: 'ə', example: 'about',   sound: '/ə/',  audio: 'assets/phonemes/ə.ogg' },
    ],
  },
  {
    category: '双元音 Diphthongs',
    phonemes: [
      { symbol: 'eɪ', example: 'day',  sound: '/eɪ/', audio: 'assets/phonemes/eɪ.ogg' },
      { symbol: 'aɪ', example: 'my',   sound: '/aɪ/', audio: 'assets/phonemes/aɪ.ogg' },
      { symbol: 'ɔɪ', example: 'boy',  sound: '/ɔɪ/', audio: 'assets/phonemes/ɔɪ.ogg' },
      { symbol: 'aʊ', example: 'now',  sound: '/aʊ/', audio: 'assets/phonemes/aʊ.ogg' },
      { symbol: 'əʊ', example: 'go',   sound: '/əʊ/', audio: 'assets/phonemes/əʊ.ogg' },
      { symbol: 'ɪə', example: 'ear',  sound: '/ɪə/', audio: 'assets/phonemes/ɪə.ogg' },
      { symbol: 'eə', example: 'air',  sound: '/eə/', audio: 'assets/phonemes/eə.ogg' },
      { symbol: 'ʊə', example: 'sure', sound: '/ʊə/', audio: 'assets/phonemes/ʊə.ogg' },
    ],
  },
  {
    category: '清辅音 Voiceless Consonants',
    phonemes: [
      { symbol: 'p', example: 'pen',     sound: '/p/',  audio: 'assets/phonemes/p.ogg' },
      { symbol: 't', example: 'tea',     sound: '/t/',  audio: 'assets/phonemes/t.ogg' },
      { symbol: 'k', example: 'cat',     sound: '/k/',  audio: 'assets/phonemes/k.ogg' },
      { symbol: 'f', example: 'fish',    sound: '/f/',  audio: 'assets/phonemes/f.ogg' },
      { symbol: 'θ', example: 'think',   sound: '/θ/',  audio: 'assets/phonemes/θ.ogg' },
      { symbol: 's', example: 'sun',     sound: '/s/',  audio: 'assets/phonemes/s.ogg' },
      { symbol: 'ʃ', example: 'ship',    sound: '/ʃ/',  audio: 'assets/phonemes/ʃ.ogg' },
      { symbol: 'tʃ', example: 'chair',  sound: '/tʃ/', audio: 'assets/phonemes/tʃ.ogg' },
      { symbol: 'h', example: 'hat',     sound: '/h/',  audio: 'assets/phonemes/h.ogg' },
    ],
  },
  {
    category: '浊辅音 Voiced Consonants',
    phonemes: [
      { symbol: 'b', example: 'book',     sound: '/b/',  audio: 'assets/phonemes/b.ogg' },
      { symbol: 'd', example: 'dog',      sound: '/d/',  audio: 'assets/phonemes/d.ogg' },
      { symbol: 'ɡ', example: 'go',       sound: '/ɡ/',  audio: 'assets/phonemes/ɡ.ogg' },
      { symbol: 'v', example: 'van',      sound: '/v/',  audio: 'assets/phonemes/v.ogg' },
      { symbol: 'ð', example: 'this',     sound: '/ð/',  audio: 'assets/phonemes/ð.ogg' },
      { symbol: 'z', example: 'zoo',      sound: '/z/',  audio: 'assets/phonemes/z.ogg' },
      { symbol: 'ʒ', example: 'vision',   sound: '/ʒ/',  audio: 'assets/phonemes/ʒ.ogg' },
      { symbol: 'dʒ', example: 'job',     sound: '/dʒ/', audio: 'assets/phonemes/dʒ.ogg' },
      { symbol: 'm', example: 'man',      sound: '/m/',  audio: 'assets/phonemes/m.ogg' },
      { symbol: 'n', example: 'no',       sound: '/n/',  audio: 'assets/phonemes/n.ogg' },
      { symbol: 'ŋ', example: 'sing',     sound: '/ŋ/',  audio: 'assets/phonemes/ŋ.ogg' },
      { symbol: 'l', example: 'leg',      sound: '/l/',  audio: 'assets/phonemes/l.ogg' },
      { symbol: 'r', example: 'red',      sound: '/r/',  audio: 'assets/phonemes/r.ogg' },
      { symbol: 'j', example: 'yes',      sound: '/j/',  audio: 'assets/phonemes/j.ogg' },
      { symbol: 'w', example: 'win',      sound: '/w/',  audio: 'assets/phonemes/w.ogg' },
    ],
  },
];
