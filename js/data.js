/**
 * 数据模块 — 动态加载单词和名言数据
 * 由于 file:// 协议下 fetch 受限，数据以 JS 模块方式内联
 */
import { wordsData } from './words-data.js';
import { quotesData } from './quotes-data.js';

export function getWords() {
  return wordsData;
}

export function getRandomWord() {
  const idx = Math.floor(Math.random() * wordsData.length);
  return wordsData[idx];
}

export function getQuotes() {
  return quotesData;
}

export function getRandomQuote() {
  const idx = Math.floor(Math.random() * quotesData.length);
  return quotesData[idx];
}
