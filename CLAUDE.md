# CLAUDE.md — AI 助手指引

## 项目概述
"英文音译学习"是一款 Windows 平台英语学习工具，纯网页应用（HTML5 + CSS3 + JS），帮助用户学习英语音标、常用单词和名人名言。

## 核心原则
1. **分步推进**：严格按照开发阶段逐步实现，每阶段完成后验证再进行下一步
2. **零依赖**：不使用 npm 包或第三方库（Google Fonts 除外）
3. **代码规范**：遵守 `docs/coding-standards.md` 中的编码规范
4. **文件记录**：每天开发结束后更新 `dev-log/` 目录下的当日日志

## 关键文件路径

### 源代码
| 文件 | 说明 |
|------|------|
| `index.html` | 主页面入口 |
| `css/style.css` | 全局样式表 |
| `js/app.js` | 主逻辑（页面切换、事件绑定、模块初始化） |
| `js/tts.js` | TTS 语音合成模块 |
| `js/history.js` | 历史记录管理（localStorage 读写） |
| `js/data.js` | 数据加载入口 |

### 数据文件
| 文件 | 说明 |
|------|------|
| `data/words.json` | 3000 常用英语单词（word + phonetic + translation） |
| `data/quotes.json` | 200 英文名言（quote + author + phonetic + translation） |

### 设计资源
| 文件 | 说明 |
|------|------|
| `assets/illustrations.svg` | 动漫风格 SVG 插画元素 |

### 项目文档（docs/）
| 文件 | 说明 |
|------|------|
| `docs/requirements.md` | 需求文档 —— 功能需求与非功能需求 |
| `docs/design-spec.md` | UI/UX 设计规范 —— 配色、字体、间距、动画、布局 |
| `docs/tech-spec.md` | 技术规格 —— 浏览器兼容性、API 设计、存储方案 |
| `docs/data-schema.md` | 数据结构定义 —— 音标、单词、名言、历史记录格式 |
| `docs/dev-plan.md` | 开发阶段与里程碑 —— 7 个 Phase 的计划和验收标准 |
| `docs/coding-standards.md` | 编码规范 —— HTML/CSS/JS 编写标准 |

### 日志
| 目录 | 说明 |
|------|------|
| `dev-log/` | 每日开发日志，按日期命名（如 `2026-06-07.md`） |

## 工作流程指引

### 开发时
1. 查看 `docs/dev-plan.md` 确定当前应进行的 Phase
2. 阅读相关 `docs/` 文件了解该 Phase 的具体要求
3. 按 `docs/coding-standards.md` 规范编写代码
4. 每完成一个功能点，在浏览器中验证
5. 当天开发结束后，更新 `dev-log/` 中的日志文件

### 修改代码时
- 保持 CSS 变量集中管理，不硬编码色值
- JS 模块保持单一职责，新功能优先新建模块
- 修改数据结构时同步更新 `docs/data-schema.md`
- 涉及 UI 变化时参考 `docs/design-spec.md`

### 生成数据时
- 单词分批生成，每批 500 个，写入 `data/words.json`
- 名言分批生成，每批 50 句，写入 `data/quotes.json`
- 每批生成后验证 JSON 格式正确（可解析、字段完整）

### 测试验证时
- 双击 `index.html` 在 Chrome/Edge 中打开
- F12 控制台检查无红色报错
- 手动测试目标功能
- 刷新页面验证 localStorage 持久化

## 技术注意事项
- 由于 `file://` 协议下 `fetch` 会因 CORS 失败，JSON 数据不应通过 fetch 加载，而应直接内联为 JS 常量
- TTS 语速默认 0.85（适合学习）
- localStorage key 使用 `english_learner_history`
- 历史记录上限 20 条，降序排列
