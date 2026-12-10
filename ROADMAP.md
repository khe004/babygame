# Roadmap

## 已完成

- **字母发音**：`audio/sounds/` 里有 25 个音频（c 和 k 共用一个），学习卡片、拼读和翻卡片测试都会播放。
- **例词图片**：ill 🤒、zipper 🤐、yellow 💛、upside down 🙃、zip 🤐 换成了 injection 💉、unhappy ☹️、yawn 🥱、zigzag ⚡、bin 🗑️。
- **认汉字**：`chinese.html`，60 个字，带笔顺动画和跟着写（来自 `claude/project-thread-i2b6f8` 分支的 Hanzi Writer）。

## 待办

### 1. 例词也用录好的音频（可选）

例词现在还是浏览器语音读，各设备声音不一样。可以像字母音一样生成 `audio/words/<单词>.mp3`，加载失败时回退到浏览器语音。

### 2. 发布网址

开启 GitHub Pages（Settings → Pages，Source 选 `main`），之后可以用 `https://khe004.github.io/babygame/` 在手机和平板上打开。

## 以后再做

- 认汉字：继续加字（在 `chinese.html` 加数据，再从 npm 包 `hanzi-writer-data` 取笔画加进 `vendor/hanzi-writer/strokes.js`）；给象形字（田 土 雨 人 口 手 足 耳 目 禾 鸟 虫 子）加字源图，从古文字图形慢慢变成现在的字。
- 长元音（a_e、ee 等）和字母组合（sh、ch、th）。
- 可解码的小故事：只用孩子学过的音写的句子。
