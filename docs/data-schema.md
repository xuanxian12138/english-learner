# 数据结构定义

## 1. 音标 (phonetics)

```json
{
  "category": "长元音",
  "phonemes": [
    {
      "symbol": "i:",
      "example": "see",
      "sound": "/iː/"
    }
  ]
}
```

| 字段 | 类型 | 说明 |
|------|------|------|
| category | string | 音标分类名称 |
| phonemes[].symbol | string | 音标符号 |
| phonemes[].example | string | 示例单词 |
| phonemes[].sound | string | IPA 完整注音（用于展示） |

### 音标分类
1. 长元音 (Long Vowels) — /iː/ /ɜː/ /ɔː/ /uː/ /ɑː/
2. 短元音 (Short Vowels) — /ɪ/ /e/ /æ/ /ʌ/ /ɒ/ /ʊ/ /ə/
3. 双元音 (Diphthongs) — /eɪ/ /aɪ/ /ɔɪ/ /aʊ/ /əʊ/ /ɪə/ /eə/ /ʊə/
4. 清辅音 (Voiceless Consonants) — /p/ /t/ /k/ /f/ /θ/ /s/ /ʃ/ /tʃ/ /h/
5. 浊辅音 (Voiced Consonants) — /b/ /d/ /ɡ/ /v/ /ð/ /z/ /ʒ/ /dʒ/ /m/ /n/ /ŋ/ /l/ /r/ /j/ /w/

## 2. 单词 (words.json)

```json
[
  {
    "word": "abandon",
    "phonetic": "/əˈbændən/",
    "translation": "放弃"
  }
]
```

| 字段 | 类型 | 说明 |
|------|------|------|
| word | string | 英文单词 |
| phonetic | string | IPA 音标 |
| translation | string | 中文翻译 |

- 总计 3000 条
- 按常用度排序（高频在前）
- 去重保证

## 3. 名言 (quotes.json)

```json
[
  {
    "quote": "The only way to do great work is to love what you do.",
    "author": "Steve Jobs",
    "phonetic": "ðə ˈəʊnli weɪ tə duː ɡreɪt wɜːk ɪz tə lʌv wɒt juː duː",
    "translation": "成就伟业的唯一途径是热爱你所做的事。"
  }
]
```

| 字段 | 类型 | 说明 |
|------|------|------|
| quote | string | 英文名言原文 |
| author | string | 作者 |
| phonetic | string | 整句 IPA 注音（关键词注音） |
| translation | string | 简练中文翻译（≤25字） |

- 总计 200 条
- 长度适中（10-25 词）
- 来源多样化（电影、文学、名人、谚语）

## 4. 历史记录 (localStorage)

Key: `english_learner_history`

```json
[
  {
    "type": "word",
    "content": "abandon",
    "detail": "/əˈbændən/ 放弃",
    "timestamp": "2026-06-07T10:30:00.000Z"
  },
  {
    "type": "quote",
    "content": "The only way to do great work is to love what you do.",
    "detail": "Steve Jobs — 成就伟业的唯一途径是热爱你所做的事。",
    "timestamp": "2026-06-07T10:35:00.000Z"
  }
]
```

| 字段 | 类型 | 说明 |
|------|------|------|
| type | enum | `"word"` 或 `"quote"` |
| content | string | 单词或名言原文 |
| detail | string | 展示用详情（音标+翻译或作者+翻译） |
| timestamp | string | ISO 8601 时间戳 |

- 数组最大长度：20
- 降序排列：timestamp 越新越靠前
- 写入时自动裁剪超出部分
