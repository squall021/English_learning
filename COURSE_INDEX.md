# 英語學習網站｜課程索引

## 已實作課程

網站由 `courses/index.mjs` 載入六堂生活會話、四個發音與拼讀單元及一堂基礎文法課。菜單、告示、站牌、標籤與簡訊均為原創教材。生活會話課可從任一課開始，發音與拼讀可依下列順序練習。

| 課程 ID | 分類 | 標題 | 學習目標 | 來源檔 |
| --- | --- | --- | --- | --- |
| `introductions` | 生活會話 01 | 打招呼與自我介紹 | 說出姓名與家鄉，並問對方一個問題。 | [會話教材](courses/conversations.mjs) |
| `numbers-hours` | 生活會話 02 | 數字、時間與營業資訊 | 聽辨 15／50 與 13／30，並讀出週六開放時間。 | [會話教材](courses/conversations.mjs) |
| `cafe-order` | 生活會話 03 | 在咖啡店點餐 | 根據菜單點飲料、說出尺寸與外帶方式，再用新菜單點餐。 | [點餐教材](courses/cafe-order.mjs) |
| `shopping-sizes` | 生活會話 04 | 購物、價格與尺寸 | 問衣服的價格、尺寸及能不能試穿。 | [會話教材](courses/conversations.mjs) |
| `directions-transit` | 生活會話 05 | 問路與搭車 | 聽懂出口與方向，並從站牌選出正確公車路線。 | [會話教材](courses/conversations.mjs) |
| `invitations-reschedule` | 生活會話 06 | 邀約與改時間 | 練習接受與婉拒，回覆一則提出新時間的簡訊。 | [會話教材](courses/conversations.mjs) |
| `letter-sounds` | 發音與拼讀 01 | 字母音 | 聽出單字開頭的 `/m/`、`/s/`、`/b/`，找出用品標籤。 | [發音教材](courses/phonics.mjs) |
| `short-vowels` | 發音與拼讀 02 | 短母音 | 比較五個短母音，分辨中間母音不同的商品標籤。 | [發音教材](courses/phonics.mjs) |
| `letter-groups` | 發音與拼讀 03 | 常見字母組合 | 從 `sh`、`ch` 與 `th` 的線索辨認接駁車指標。 | [發音教材](courses/phonics.mjs) |
| `word-stress` | 發音與拼讀 04 | 單字重音 | 聽出雙音節單字的重拍，跟讀買車票的短句。 | [發音教材](courses/phonics.mjs) |
| `grammar-be-verb` | 基礎文法 01 | 主詞與 be 動詞 | 用 `am`、`is`、`are` 說明身分、狀態或來自哪裡，並問對方是不是新成員。 | [文法教材](courses/grammar.mjs) |

基礎文法課程的文法範圍參照[十二年國教英語文課綱附錄六](https://stv.naer.edu.tw/data/course_outline/pta_18518_3555074_59836.pdf#page=70)，生活任務的難度參照[全民英檢初級的能力描述](https://www.gept.org.tw/Exam_intro/t01_introduction.asp)。

## 維護方式

- 課程清單以網站實際載入的教材為準。以穩定 ID 對應來源，呈現正式分類和順序。
- 新增或更動課程時，核對學習目標、先備內容、相關課和來源檔。同一主題再次出現時，確認它與前課的銜接方式。
- 編寫與驗收方式見 [課程編寫規範](COURSE_GUIDELINES.md)。
