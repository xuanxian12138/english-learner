# 技术规格说明

## 技术栈
- **前端**：HTML5 + CSS3 + Vanilla JavaScript (ES6+)
- **发音**：Web Speech API (SpeechSynthesis)
- **存储**：浏览器 localStorage
- **构建**：无需构建工具，直接运行
- **依赖**：零 npm 依赖，仅 Google Fonts CDN（可选离线）

## 浏览器兼容性

| API | Chrome | Edge | Firefox |
|-----|--------|------|---------|
| SpeechSynthesis | 33+ | 79+ | 49+ |
| localStorage | 4+ | 12+ | 3.5+ |
| ES6 Modules | 61+ | 79+ | 60+ |
| CSS Variables | 49+ | 79+ | 31+ |
| CSS Grid | 57+ | 79+ | 52+ |

**目标最低版本**：Chrome 90+, Edge 90+

## 文件加载方式
- `index.html` 使用 `<script type="module" src="js/app.js">` 加载主入口
- `js/app.js` 通过 `import` 加载其他 JS 模块
- JSON 数据通过 `fetch()` 加载
- 由于浏览器 CORS 限制，本地 JSON 文件需通过 `fetch` 从相对路径加载
  - **解决方案**：如果是 `file://` 协议打开，改用 `<script>` 标签直接内联数据为 JS 变量
  - 或使用 Chrome 的 `--allow-file-access-from-files` 启动参数

## TTS 模块设计

```js
// tts.js
/**
 * 播放英语语音
 * @param {string} text - 要朗读的文本
 * @param {Object} options
 * @param {number} options.rate - 语速 0.1-10，默认 0.85
 * @param {string} options.lang - 语言，默认 'en-US'
 */
export function speak(text, options = {}) { ... }
```

- 优先选择 `en-US` 语音
- 语速默认 0.85（稍慢，适合学习）
- 错误处理：若浏览器不支持 TTS，显示提示

## localStorage 设计

| Key | 内容 | 格式 |
|-----|------|------|
| `english_learner_history` | 历史记录数组 | JSON 字符串 |

- 最大记录数：20
- 写入时自动裁剪至 20
- 读取失败时返回空数组

## 数据加载策略
- 由于 `file://` 协议下 `fetch` JSON 会失败，采用 `data.js` 作为数据入口
- `data.js` 以 `<script>` 标签直接引入（非 module），定义全局变量
- 或者将单词和名言数据直接内联到 `data.js` 中作为导出的常量
- 优选方案：`data.js` 使用 ES module 直接导出数据数组，避免 fetch 问题

## 错误处理策略
- TTS 不可用：静默降级，显示提示文字"浏览器不支持语音播放"
- localStorage 满：静默裁剪旧数据
- JSON 数据加载失败：console.error + 页面显示错误提示
- 所有错误不影响页面基本交互
