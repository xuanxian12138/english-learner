/**
 * 历史记录管理模块 — localStorage 读写
 */

const STORAGE_KEY = 'english_learner_history';
const MAX_RECORDS = 20;

/**
 * 获取所有历史记录
 * @returns {Array<{type: string, content: string, detail: string, timestamp: string}>}
 */
export function getHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data;
  } catch {
    return [];
  }
}

/**
 * 添加一条历史记录
 * @param {{type: string, content: string, detail: string}} record
 */
export function addRecord(record) {
  const history = getHistory();

  // 去重：如果已存在相同 content 的记录，先移除旧记录
  const filtered = history.filter(r => r.content !== record.content);

  const newRecord = {
    type: record.type,
    content: record.content,
    detail: record.detail,
    timestamp: new Date().toISOString(),
  };

  filtered.unshift(newRecord);

  // 只保留最近 MAX_RECORDS 条
  const trimmed = filtered.slice(0, MAX_RECORDS);

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  } catch {
    console.warn('localStorage 写入失败，可能已满');
  }
}

/**
 * 清空所有历史记录
 */
export function clearHistory() {
  localStorage.removeItem(STORAGE_KEY);
}

/**
 * 搜索历史记录
 * @param {string} query - 搜索词
 * @returns {Array}
 */
export function searchHistory(query) {
  if (!query || !query.trim()) return getHistory();
  const q = query.trim().toLowerCase();
  return getHistory().filter(r =>
    r.content.toLowerCase().includes(q) ||
    r.detail.toLowerCase().includes(q)
  );
}
