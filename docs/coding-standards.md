# 编码规范

## HTML
- 使用 HTML5 语义标签：`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`
- 标签属性使用双引号
- 缩进：2 空格
- `data-*` 属性用于 JS 交互数据传递
- 所有文本内容包裹在语义标签中，避免裸文本

示例：
```html
<section class="tab-content" id="tab-phonetics" data-tab="phonetics">
  <h2 class="section-title">音标学习</h2>
  <div class="phonetics-grid"></div>
</section>
```

## CSS
- CSS 变量集中定义在 `:root` 中
- 类名使用 BEM 风格：`block__element--modifier`
- 避免深层嵌套（最多 2 层）
- 颜色使用 CSS 变量，禁止硬编码色值
- 动画使用 `transform` 和 `opacity`，避免 `width/height` 动画
- 响应式使用 `@media` 查询，移动优先

示例：
```css
:root {
  --color-bg: #FEFAF6;
  --color-primary: #E8A0BF;
}

.phonetics-card {
  background: var(--color-card);
  border-radius: var(--radius-card);
}

.phonetics-card:hover {
  transform: translateY(-2px);
}
```

## JavaScript
- ES6 模块化：`export` / `import`
- 函数单一职责，每个函数不超过 30 行
- 公共方法使用 JSDoc 注释
- 变量命名：camelCase
- 常量命名：UPPER_SNAKE_CASE
- 优先使用 `const`，必要时用 `let`，禁用 `var`
- 事件委托优先于逐个绑定
- 避免全局变量，模块作用域隔离

示例：
```js
/**
 * 播放英语语音
 * @param {string} text - 要朗读的文本
 * @param {Object} [options] - 可选配置
 * @param {number} [options.rate=0.85] - 语速
 */
export function speak(text, { rate = 0.85 } = {}) {
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = rate;
  utterance.lang = 'en-US';
  speechSynthesis.speak(utterance);
}
```

## 数据文件
- JSON 格式，UTF-8 编码
- 2 空格缩进
- 数组顶层结构
- 所有字符串使用双引号
- 确保 JSON 格式合法（无尾逗号）

## Git 提交规范（未来）
- feat: 新功能
- fix: 修复
- style: 样式调整
- docs: 文档更新
- refactor: 重构
