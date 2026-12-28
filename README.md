# 心理學十間房

十科 × 50 條的心理學科普網站。純前端，雙擊 `index.html` 就能看。

線上版：https://102938374jdk.github.io/psy-ten/ （改完 commit＋push main 就更新）

`data/`、`tools/`、`art-src/`、`SPEC.md`、`psy.exe` 只留在本機，不在這個儲存庫。

首頁十扇、每科五扇拉門，一次開一扇（`app.js` 的 `doors()`、`slide()`）。條目是一頁繪本：該科房間當背景，圖文輪流往下讀，每段最多約兩句。首頁門上的問題在 `ASK`。加東西時不要讓畫面多出第二種操作。

## 檔案

| 檔案 | 用途 |
|---|---|
| `data/<科>.txt` | 內容原稿，改內容只改這裡 |
| `data.js` | 由工具產生，不要手改 |
| `index.html` `style.css` `app.js` | 版面、程式 |
| `img/` | `head` 首頁封面；`<科>` 條目頁左圖；`<科>-0` 首頁的門；`<科>-1`～`-5` 主題門 |
| `img/t/` | 條目專屬插畫，`<科>-<條號>a` 畫原理、`b` 畫例子。500 條共 1000 張都已完成（`app.js` 的 `ART` 記每科做到第幾條） |
| `img/wall` `paper` `grain` | 牆紙、紙頁、門板的底紋 |
| `art-src/strip/` | 條目插畫的四格原圖，用 `python art-src/strip.py <科> <章>` 切開。構想在 `art-src/prompts/<科>.md`；`python art-src/gen.py <分鐘> <科>` 用 agy 生圖（每 5 小時約十張），其餘用瀏覽器的 Gemini |
| `art-src/` | 插畫原圖。換圖後改 `cut.py` 的焦點座標，跑 `python art-src/cut.py`，把印出的 `OFF`、`AT` 貼回 `app.js`。`old/` 是前兩版的版面 |
| `SPEC.md` | 寫作與查證規格 |
| `psy.exe` | 檢查與產生工具（原始碼在 `tools/src/main.rs`） |

## 改內容

1. 編輯 `data/<科>.txt`，欄位意思見 `SPEC.md`。`v:` 是查證筆記，不會出現在網站上。
2. `./psy check <科>`：檢查欄位、字數與出處，要 0 個問題。
3. `node tools/dup.cjs`：列出跨科引用同一篇文獻的條目，人工判斷是否重複。
4. `./psy build`：十科都通過才會寫出 `data.js`。

查文獻：`./psy find 關鍵字`、`./psy get DOI`。

## 測試

`node tools/test.cjs flow|layout|items0|items1`（用本機 Edge，一次跑一個）

## 每年要更新

- 諮商科「青壯年有免費諮商方案」：年齡、次數與年度
- 頁尾與諮商科的求助專線
- `app.js` 關於頁的查證日期
