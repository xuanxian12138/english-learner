/**
 * TTS 语音合成模块 — 浏览器 Web Speech API 封装
 */

const DEFAULT_RATE = 0.85;
const DEFAULT_LANG = 'en-US';

/**
 * 检查浏览器是否支持 TTS
 * @returns {boolean}
 */
export function isSupported() {
  return 'speechSynthesis' in window;
}

/**
 * 播放英语语音
 * @param {string} text - 要朗读的文本
 * @param {Object} [options]
 * @param {number} [options.rate=0.85] - 语速 0.1-10
 * @param {string} [options.lang='en-US'] - 语言代码
 */
export function speak(text, { rate = DEFAULT_RATE, lang = DEFAULT_LANG } = {}) {
  if (!isSupported()) {
    console.warn('浏览器不支持语音合成');
    return;
  }

  // 取消正在播放的语音，避免队列堆积
  speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = rate;
  utterance.lang = lang;

  // 尝试选择英语语音
  const voices = speechSynthesis.getVoices();
  const enVoice = voices.find(v => v.lang.startsWith('en') && v.name.includes('Google'))
    || voices.find(v => v.lang.startsWith('en-US'))
    || voices.find(v => v.lang.startsWith('en'));
  if (enVoice) {
    utterance.voice = enVoice;
  }

  speechSynthesis.speak(utterance);
}

/**
 * 获取可用语音列表
 * @returns {SpeechSynthesisVoice[]}
 */
export function getVoices() {
  return speechSynthesis.getVoices();
}
