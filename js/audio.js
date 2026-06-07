/**
 * 美式发音模块 — dictionaryapi.dev + 缓存
 * 获取真人美式发音 MP3 并播放
 */

const API_BASE = 'https://api.dictionaryapi.dev/api/v2/entries/en/';
const audioCache = new Map();

/**
 * 播放单词的美式发音
 * @param {string} word - 英文单词
 * @returns {Promise<void>}
 */
export async function playWordAudio(word) {
  try {
    let audioUrl = audioCache.get(word);

    if (!audioUrl) {
      audioUrl = await fetchAudioUrl(word);
      if (audioUrl) {
        audioCache.set(word, audioUrl);
      }
    }

    if (audioUrl) {
      const audio = new Audio(audioUrl);
      await audio.play();
    } else {
      // Fallback: 用浏览器 TTS
      fallbackTTS(word);
    }
  } catch {
    fallbackTTS(word);
  }
}

/**
 * 从 API 获取美式发音 URL
 * @param {string} word
 * @returns {Promise<string|null>}
 */
async function fetchAudioUrl(word) {
  try {
    const resp = await fetch(API_BASE + encodeURIComponent(word));
    if (!resp.ok) return null;
    const data = await resp.json();
    if (!Array.isArray(data) || !data.length) return null;

    // 遍历所有 phonetics，找美式发音音频
    for (const entry of data) {
      for (const p of (entry.phonetics || [])) {
        if (p.audio) {
          return p.audio;
        }
      }
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Fallback TTS 发音
 */
function fallbackTTS(word) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(word);
  u.rate = 0.85;
  u.lang = 'en-US';
  speechSynthesis.speak(u);
}

/**
 * 获取缓存状态
 * @returns {number}
 */
export function cacheSize() {
  return audioCache.size;
}
