# 英語學習網站

「日常英語」以繁體中文輔助英語入門學習，適合台灣青少年以上、剛入門或想重新練習生活英語的學習者。首頁的「找到我的第一課」可依目前的能力選擇發音與拼讀、基礎文法或生活會話，使用指南會列出第一課、後續兩步和 10 分鐘試學安排。每單元用一項生活任務來練習。

## 線上課程

[開啟正式網站](https://squall021.github.io/English_learning/)。GitHub Pages 會從 `main` 分支的根目錄發布網站。

## 本機啟動

在專案根目錄執行以下命令，再用瀏覽器開啟 [本機網站](http://127.0.0.1:8765/)。網站使用原生 HTML、CSS 與 JavaScript，安裝 Python 3 即可啟動本機伺服器。

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

入口為 `index.html`。請透過 HTTP 開啟，讓瀏覽器能載入教材模組。靜態伺服器需將 `.mjs` 提供為 JavaScript。`courses/` 存放教材，`js/` 存放畫面邏輯和判分，`assets/audio/` 存放本機音訊及逐句時間碼。

可在本機直接開啟[使用指南](http://127.0.0.1:8765/?guide)。網址可指定 `?guide=phonics`、`?guide=grammar` 或 `?guide=conversation`，路線文案和課程 ID 設於 `js/learning-guide.mjs`。

有 Node.js 時，可在專案根目錄執行 `node --test`，檢查進度匯入、續學順序、課程搜尋及教材判分。

## 瀏覽器回歸測試

另備 Python 3、Node.js 可載入的 `playwright` 套件及本機 Chrome、Edge，從根目錄執行下列命令。網站本身不需要 Playwright。

```powershell
node tools/ui-regression.cjs chrome --full
node tools/ui-regression.cjs msedge --full
```

腳本自動啟停隨機連接埠的本機伺服器，每個案例使用獨立的瀏覽器環境。拿掉 `--full` 可只跑操作測試。完整模式另檢查正式課程與閱讀題的空白、錯答及指定正解、通過紀錄、不同寬度下的頁面溢出和音訊解碼。觸控及輸入法為模擬，音訊解碼不檢查發音是否正確。

## 文件導覽

- [專案工作規則](AGENTS.md)說明開發、教材更新及驗證流程。
- [課程編寫規範](COURSE_GUIDELINES.md)說明課程結構、英語用法與判分原則。
- [課程索引](COURSE_INDEX.md)記錄已實作教材及其來源。

## 學習方式與紀錄

- 生活會話共十六課，依序看任務、聽短對話、展開逐句原文與繁中對照、換詞跟讀、角色接話，最後完成任務。情境從自我介紹、點餐、搭車延伸到飯店入住、購物退換貨、超市找商品、郵局寄件、失物招領及活動報名。發音與拼讀共五個單元，可聽字詞和字母名稱示範、跟讀、辨音並練習拼姓名。
- 基礎文法共三十五課。第 1–10 課練基本句型、時間與地點和常用時態。第 11–20 課練疑問詞、數量、冠詞、比較、建議、連接詞及過去的事件與經驗。第 21–25 課用現在完成式說明持續時間與完成進度，再練操作指示、區分禁止和不必，以及提出備案。第 26–30 課練習描述習慣、說明數量是否足夠、用關係子句辨認人或物，以及用過去式被動語態回報進度。第 31–35 課練習說明例行流程與能否做到某件事、禮貌詢問資訊、安排行動順序和談假想情況。每課依序讀雙語生活例句、看繁中拆解、比較句型、答題，再用同一句型完成新情境任務。
- 生活會話目錄可依情境篩選。會話與文法目錄支援課號（例如 `01`、`第 1 課`）、中英文混寫及部分文法別名，優先顯示標題符合的項目。首頁的「今天練 3 題」在三題都通過時顯示總結，可再練一次或接著練生活閱讀。
- 從指南進入課程時，網址會附上 `route`，課末優先顯示指南下一步。由一般目錄進入時沿用系列課序。課程標題旁可直接前往練習，已有進度時會跳到第一個尚未通過的題目。完成後首頁會提供下一課與複習，同系列都完成時可探索其他課程，全站完成時可重新複習。
- 按播放後才會出聲。打開逐句原文時，可以重播單句、隱藏中文，並看到播放中的句子。音訊無法播放時，可展開課堂或聽力題原文，繼續作答。
- 每課題目全部通過後，課程會標記為已完成。網站在 `localStorage` 以 `english-learning:progress:v2:` 開頭的鍵逐題保存通過紀錄，並匯入 `english-learning:progress:v1` 的舊紀錄。`english-learning:recent-course:v1` 記錄最後開啟的正式課程，供首頁接續學習。三題快練與生活閱讀的結果留在當次頁面。作答文字不會儲存或送出。
- `english-learning:recent-guide:v1` 僅記錄上次上課的指南路線，直接開啟一般課程時會移除此值。不同瀏覽器、連接埠或主機名稱各自保存進度。清除網站資料會移除進度。

## 維護教材素材

英語對話與範例使用 Windows 美式英語合成語音預先製成 MP3，以音高區分對話角色。若修改有音訊的英文台詞，可用 Windows PowerShell 7、可使用的 `en-US` 語音、Node.js 及 FFmpeg（含 `ffprobe`）重新產生。同步更新 [課程索引](COURSE_INDEX.md)，並抽聽變更後的音訊與逐句原文。

```powershell
./tools/build-audio.ps1
```

需逐字念字母名稱時，可在製作音訊用的 `spoken` 欄位以大括號標記，例如 `{LIN}`。畫面上的原文仍寫作 `L-I-N`。

首頁情境照 `assets/cafe-hero.webp` 使用內建 ImageGen 製作。課內菜單、告示、站牌和簡訊為原創文字教材。

<details>
<summary>首頁照片的生成提示詞</summary>

Create a natural editorial photograph for the right panel of a contemporary Traditional Chinese everyday-English self-study website. Landscape 3:2 composition for a wide crop. At a small independent Taiwanese cafe, a dark navy ceramic cappuccino cup with heart latte art and saucer sits on a sunlit cream laminate counter, beside a brown kraft takeaway cup with ivory lid and a cream paper menu card edged in muted coral, tilted on the counter. Show only discreet tiny blurred menu typography with no legible wording needed. Warm late morning window light, clean diagonal shadows, deep ink navy, warm ivory, and touches of muted coral. Cropped medium-close at a gentle overhead angle with believable textures, subtle film grain, art-directed but realistic. The cups and card are grouped around center, comfortably inside safe central 70 percent for mobile cropping, enough contrast across panel. No people, no hands, no logos, no watermark, no overlay text, no graphical website layout.

</details>
