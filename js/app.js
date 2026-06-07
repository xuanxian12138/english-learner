/**
 * 主应用逻辑 — 标签页切换、事件绑定、模块初始化
 */
import { phoneticsData } from './phonetics.js';
import { speak } from './tts.js';
import { getRandomWord, getRandomQuote } from './data.js';
import { addRecord, getHistory, clearHistory, searchHistory } from './history.js';
import { playWordAudio } from './audio.js';

let currentWord = null;
let currentQuote = null;

document.addEventListener('DOMContentLoaded', () => {
  initTabNavigation();
  renderPhonetics();
  initWordModule();
  initQuoteModule();
  initHistoryModule();
});

/* ===== 标签导航 ===== */
function initTabNavigation() {
  const navButtons = document.querySelectorAll('.nav-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.tab;

      navButtons.forEach(b => b.classList.remove('nav-btn--active'));
      btn.classList.add('nav-btn--active');

      tabContents.forEach(tab => tab.classList.remove('tab-content--active'));
      const targetContent = document.getElementById(`tab-${targetTab}`);
      if (targetContent) {
        targetContent.classList.add('tab-content--active');
        if (targetTab === 'history') renderHistory();
      }
    });
  });
}

/* ===== 音标模块 ===== */
function renderPhonetics() {
  const container = document.getElementById('phonetics-container');
  if (!container) return;

  container.innerHTML = phoneticsData.map(category => `
    <div class="phonetics-category">
      <h3 class="phonetics-category__title">${category.category}</h3>
      <div class="phonetics-grid">
        ${category.phonemes.map(p => `
          <button class="phonetics-card" data-audio="${p.audio || ''}" data-speak="${p.example}">
            <span class="phonetics-card__symbol">${p.symbol}</span>
            <span class="phonetics-card__sound">${p.sound}</span>
            <span class="phonetics-card__example">${p.example}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `).join('');

  container.querySelectorAll('.phonetics-card').forEach(card => {
    card.addEventListener('click', () => {
      const audioSrc = card.dataset.audio;
      if (audioSrc) {
        // 尝试播放 .ogg 音频文件
        const audio = new Audio(audioSrc);
        audio.play().catch(() => {
          // Fallback: 用 TTS 读示例单词
          const word = card.dataset.speak;
          if (word) speak(word);
        });
      } else {
        const word = card.dataset.speak;
        if (word) speak(word);
      }
    });
  });
}

/* ===== 单词模块 ===== */
function initWordModule() {
  const wordText = document.getElementById('word-text');
  if (!wordText) return;

  showRandomWord();

  wordText.addEventListener('click', () => {
    if (currentWord) playWordAudio(currentWord.word);
  });
  document.getElementById('word-btn-next').addEventListener('click', showRandomWord);
  document.getElementById('word-btn-save').addEventListener('click', saveCurrentWord);
}

function showRandomWord() {
  const word = getRandomWord();
  if (!word) return;
  currentWord = word;
  document.getElementById('word-text').textContent = word.word;
  document.getElementById('word-phonetic').textContent = word.phonetic;
  document.getElementById('word-pos').textContent = word.pos || '';
  document.getElementById('word-translation').textContent = word.translation;
}

function saveCurrentWord() {
  if (!currentWord) return;
  addRecord({
    type: 'word',
    content: currentWord.word,
    detail: `${currentWord.phonetic} ${currentWord.pos || ''} ${currentWord.translation}`,
  });
}

/* ===== 名言模块 ===== */
function initQuoteModule() {
  const quoteText = document.getElementById('quote-text');
  if (!quoteText) return;

  showRandomQuote();

  document.getElementById('quote-btn-speak').addEventListener('click', () => {
    if (currentQuote) speak(currentQuote.quote, { rate: 0.8 });
  });
  document.getElementById('quote-btn-next').addEventListener('click', showRandomQuote);
  document.getElementById('quote-btn-save').addEventListener('click', saveCurrentQuote);
}

function showRandomQuote() {
  const quote = getRandomQuote();
  if (!quote) return;
  currentQuote = quote;
  document.getElementById('quote-text').textContent = `"${quote.quote}"`;
  document.getElementById('quote-author').textContent = `— ${quote.author}`;
  document.getElementById('quote-phonetic').textContent = quote.phonetic;
  document.getElementById('quote-translation').textContent = quote.translation;
}

function saveCurrentQuote() {
  if (!currentQuote) return;
  addRecord({
    type: 'quote',
    content: currentQuote.quote,
    detail: `${currentQuote.author} — ${currentQuote.translation}`,
  });
}

/* ===== 历史记录模块 ===== */
function initHistoryModule() {
  document.getElementById('history-search').addEventListener('input', e => {
    renderHistory(e.target.value);
  });
  document.getElementById('history-btn-clear').addEventListener('click', () => {
    if (confirm('确定要清空所有历史记录吗？')) {
      clearHistory();
      document.getElementById('history-search').value = '';
      renderHistory();
    }
  });
}

function renderHistory(query) {
  const records = query ? searchHistory(query) : getHistory();
  const listEl = document.getElementById('history-list');

  if (records.length === 0) {
    listEl.innerHTML = `
      <div class="history-empty">
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none" class="history-empty__illustration">
          <circle cx="50" cy="50" r="45" fill="#F9E4EF" stroke="#E8A0BF" stroke-width="2"/>
          <text x="50" y="45" text-anchor="middle" font-size="24">🐱</text>
          <text x="50" y="70" text-anchor="middle" font-size="10" fill="#C47EA6">暂无记录</text>
        </svg>
        <p class="history-empty__text">${query ? '没有匹配的记录' : '还没有学习记录，快去学习吧！'}</p>
      </div>`;
    return;
  }

  listEl.innerHTML = records.map(r => {
    const time = new Date(r.timestamp);
    const timeStr = `${time.getMonth() + 1}/${time.getDate()} ${time.getHours().toString().padStart(2, '0')}:${time.getMinutes().toString().padStart(2, '0')}`;
    const icon = r.type === 'word' ? '📝' : '💬';
    return `
      <div class="history-item">
        <span class="history-item__icon">${icon}</span>
        <div class="history-item__body">
          <span class="history-item__content">${escapeHtml(r.content)}</span>
          <span class="history-item__detail">${escapeHtml(r.detail)}</span>
        </div>
        <span class="history-item__time">${timeStr}</span>
      </div>`;
  }).join('');
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
