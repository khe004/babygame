# Roadmap

## 已完成

- **字母发音**：`audio/sounds/` 里有 25 个音频（c 和 k 共用一个），学习卡片、拼读和翻卡片测试都会播放。
- **例词图片**：ill 🤒、zipper 🤐、yellow 💛、upside down 🙃、zip 🤐 换成了 injection 💉、unhappy ☹️、yawn 🥱、zigzag ⚡、bin 🗑️。
- **认汉字**：`chinese.html`，60 个字。

## 待办

### 1. 例词也用录好的音频（可选）

例词现在还是浏览器语音读，各设备声音不一样。可以像字母音一样生成 `audio/words/<单词>.mp3`，加载失败时回退到浏览器语音。

### 2. 发布网址

开启 GitHub Pages（Settings → Pages，Source 选 `main`），之后可以用 `https://khe004.github.io/babygame/` 在手机和平板上打开。

### 3. 汉字笔顺

分支 `claude/project-thread-i2b6f8` 里有另一版汉字页面 `hanzi.html`：按字帖两个字一对，用 Hanzi Writer 显示笔顺动画，还能用手指跟着描。它和 `chinese.html` 是两套设计，还没有决定要不要合并，或者把笔顺功能搬进 `chinese.html`。

## 以后再做

- 认汉字：继续加字；给象形字（田 土 雨 人 口 手 足 耳 目 禾 鸟 虫 子）加字源图，从古文字图形慢慢变成现在的字。
- 长元音（a_e、ee 等）和字母组合（sh、ch、th）。
- 可解码的小故事：只用孩子学过的音写的句子。
