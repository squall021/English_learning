const duration = {
  id: "grammar-present-perfect-for-since",
  number: 21,
  title: "現在完成式 for／since：說明持續多久",
  scene: "向新同學說明在這裡住了多久",
  goal: "用 `How long` 問持續多久，並用 `for` 說一段時間、用 `since` 說開始時間。",
  minutes: 9,
  grammar: {
    context: "新同學問你在台中住了多久。你已經住了三年，現在也還住在台中。",
    examples: [
      { speaker: "同學", en: "How long have you lived in Taichung?", zh: "你在台中住了多久？" },
      { speaker: "你", en: "I've lived here for three years.", zh: "我在這裡住了三年。" },
    ],
    rule: "說從過去持續到現在的狀態，可以用 `have` 或 `has` 加過去分詞。要交代時間長度，用 `for`。要交代起點，用 `since`。",
    caption: "用現在完成式說明持續的時間",
    patterns: [
      { label: "問持續多久", form: "`How long have you` + 過去分詞？", example: "How long have you lived here?", zh: "你在這裡住了多久？" },
      { label: "說一段時間", form: "`for` + 時間長度", example: "I've lived here for three years.", zh: "我在這裡住了三年。" },
      { label: "說開始的時間", form: "`since` + 時間起點", example: "Mia has lived here since 2022.", zh: "米雅從 2022 年起就住在這裡。" },
    ],
    note: "第 20 課用 `Have you ever …?` 問有沒有某種經驗。這課用 `How long have you …?` 問一個狀態從過去持續到現在有多久。",
    comparisons: [
      { title: "三年是一段時間，2022 年是一個起點", lines: [["時間長度", "I've known Mia for three years."], ["時間起點", "I've known Leo since 2022."]],
        explanation: "`three years` 回答「多久」，`2022` 回答「從何時開始」。" },
      { title: "現在仍參加，或是過去參加過", lines: [["現在仍是成員", "I've been in the club for two years."], ["以前是成員", "I was in the club for two years."]],
        explanation: "第一句的兩年一直算到現在。第二句用過去式，把那兩年放在過去。" },
    ],
  },
  practice: [
    {
      id: "grammar-duration-for-years", title: "說明自己住了三年",
      prompt: "填入 `for` 或 `since`。`I've lived here ___ three years.`",
      accept: [/^(?:for|(?:i have|i've) lived here for three years)$/u], model: "for",
      explanation: "`three years` 是時間長度，用 `for`。", retry: "三年回答「多久」。選出後面接一段時間的字。",
    },
    {
      id: "grammar-duration-since-year", title: "說明米雅從哪一年住在這裡",
      prompt: "米雅從 2022 年住到現在。選出正確的句子。",
      options: [["for-year", "Mia has lived here for 2022.", ""], ["have-since", "Mia have lived here since 2022.", ""], ["has-since", "Mia has lived here since 2022.", ""]],
      accept: ["has-since"], model: "Mia has lived here since 2022.",
      explanation: "主詞 `Mia` 搭配 `has`，年份作為起點時，用 `since`。", retry: "先看主詞需要 `have` 還是 `has`，再看 2022 年在這裡代表起點還是長度。",
    },
    {
      id: "grammar-duration-ask-how-long", title: "問同學在這裡住了多久",
      prompt: "同學現在還住在這裡。用 `How long` 和現在完成式問對方住了多久，使用動詞 `live`。",
      accept: [/^how long have you lived here$/u], model: "How long have you lived here?",
      explanation: "`How long` 問時間長度。問句裡把 `have` 放在主詞 `you` 前面，再接 `lived`。", retry: "用 `How long have you` 開頭，把 `live` 改成過去分詞。",
    },
  ],
  final: {
    id: "grammar-duration-club-reply", title: "回覆朋友你入社多久了", multiline: true,
    artifact: { type: "card", title: "Club Membership", lines: ["Member since: September", "Time in the club: three months", "Membership: active"] },
    prompt: "你現在仍是社團成員。用 `I've been in the club` 或其全寫開頭，寫出兩句等義的說法。第一句用 `for` 說入社三個月，第二句用 `since` 說從九月開始。",
    accept: [/^(?:i have|i've) been in the club for (?:three|3) months (?:i have|i've) been in the club since september$/u],
    model: "I've been in the club for three months. I've been in the club since September.",
    explanation: "同一段持續到現在的會籍，可以用 `for three months` 交代長度，也可以用 `since September` 交代起點。",
    retry: "兩句都用 `I've been in the club` 開頭。第一句填三個月的時間長度，第二句填九月這個起點。",
  },
};

const taskStatus = {
  id: "grammar-present-perfect-already-yet",
  number: 22,
  title: "現在完成式 already／yet：回報完成進度",
  scene: "確認出遊前哪些事已經辦好",
  goal: "用 `already` 回報已完成的事，用 `yet` 確認或說明還沒完成的事。",
  minutes: 9,
  grammar: {
    context: "你和朋友正在準備週末出遊。出發前要買票和訂房，兩人先確認目前的進度。",
    examples: [
      { speaker: "朋友", en: "Have you bought the tickets yet?", zh: "你買好票了嗎？" },
      { speaker: "你", en: "I've already bought the tickets, but I haven't booked a room yet.", zh: "我已經買好票了，但還沒訂房。" },
    ],
    rule: "回報某件事已經完成時，可以把 `already` 放在 `have` 或 `has` 和過去分詞中間。問某件事做了沒，或說還沒做時，常把 `yet` 放在句尾。",
    caption: "用現在完成式確認目前的進度",
    patterns: [
      { label: "已經辦好", form: "`have already` + 過去分詞", example: "I've already bought the tickets.", zh: "我已經買好票了。" },
      { label: "問到現在辦好了沒", form: "`Have you` + 過去分詞 + `yet`？", example: "Have you booked a room yet?", zh: "你訂好房了嗎？" },
      { label: "到現在還沒辦好", form: "`haven't` + 過去分詞 + `yet`", example: "I haven't booked a room yet.", zh: "我還沒訂房。" },
    ],
    note: "`I've` 是 `I have`，`haven't` 是 `have not`。`buy` 的過去式和過去分詞都是 `bought`，`send` 的兩種形式也一樣，都是 `sent`。",
    comparisons: [
      { title: "用不同說法回報同一件事的進度", lines: [["已經完成", "I've already sent the email."], ["還沒完成", "I haven't sent the email yet."]],
        explanation: "第一句表示信已寄出。第二句把 `have` 改成否定的 `haven't`，用句尾的 `yet` 表示到現在還沒寄。" },
      { title: "確認進度，或追問時間", lines: [["問做了沒", "Have you bought the tickets yet?"], ["問什麼時候買的", "When did you buy the tickets?"]],
        explanation: "問目前是否已完成，可以用現在完成式。知道對方已買票後，可以用過去簡單式問實際購票時間。" },
    ],
  },
  practice: [
    {
      id: "grammar-task-status-already", title: "告訴朋友已經買好票了",
      prompt: "填入 `already` 或 `yet`。`I've ___ bought the tickets.`",
      accept: [/^(?:already|(?:i have|i've) already bought the tickets)$/u], model: "already",
      explanation: "要表示已經買好票，這裡用 `already`，放在 `have` 和 `bought` 中間。", retry: "票已經買好了。找出表示「已經」的字。",
    },
    {
      id: "grammar-task-status-ask-yet", title: "問朋友訂房了沒",
      prompt: "選出使用現在完成式和 `yet`，詢問對方是否已訂房的句子。",
      options: [["have-book", "Have you book a room yet?", ""], ["did-book", "Did you book a room yet?", ""], ["have-booked", "Have you booked a room yet?", ""]],
      accept: ["have-booked"], model: "Have you booked a room yet?",
      explanation: "現在完成式問句用 `Have you` 加過去分詞 `booked`，再用 `yet` 問到現在完成了沒。", retry: "這題指定現在完成式。從 `Have you` 開頭的選項中，找出用了過去分詞的句子。",
    },
    {
      id: "grammar-task-status-not-yet", title: "說明你還沒訂房",
      prompt: "用 `have not` 或 `haven't` 和 `yet` 說「我還沒訂房」，使用 `book`。",
      accept: [/^i (?:have not|haven't) booked (?:a|the|our) (?:hotel )?room yet$/u], model: "I haven't booked a room yet.",
      explanation: "用 `haven't booked` 表達目前還沒有訂好，並把 `yet` 放在句尾。", retry: "先寫 `I haven't`，再用 `book` 的過去分詞，最後補上 `yet`。",
    },
  ],
  final: {
    id: "grammar-task-status-event-update", title: "向社團夥伴回報活動進度", multiline: true,
    artifact: { type: "card", title: "Event Checklist", lines: ["Send the email: done", "Print the posters: still to do"] },
    prompt: "先用現在完成式和 `already` 說你已寄出這封信（`send the email`），再用現在完成式和 `yet` 說你還沒印海報（`print the posters`）。可以分成兩句，也可以用 `but` 接在一起。",
    accept: [/^(?:i have|i've) (?:already sent the email|sent the email already) (?:but )?i (?:have not|haven't) printed the posters yet$/u],
    model: "I've already sent the email. I haven't printed the posters yet.",
    explanation: "`already sent` 回報已完成的工作，`haven't printed … yet` 交代目前待辦的工作。",
    retry: "第一句用 `sent` 和 `already`。第二句用 `haven't printed`，並把 `yet` 放在句尾。",
  },
};

const imperatives = {
  id: "grammar-imperatives",
  number: 23,
  title: "祈使句：用動詞原形寫操作指示",
  scene: "看懂自助借書的操作步驟",
  goal: "用動詞原形寫操作步驟，並用 `Don't` 提醒對方避免一個動作。",
  minutes: 8,
  grammar: {
    context: "圖書館的自助借書機旁有一張卡片，說明怎麼開始借書，以及什麼時候可以拿走書。",
    examples: [
      { speaker: "操作卡", en: "Scan your library card first.", zh: "請先掃描你的借書證。" },
      { speaker: "操作卡", en: "Don't remove the book until you see a green check mark.", zh: "看到綠色打勾符號之前，請先別拿走書。" },
    ],
    rule: "寫操作指示時，可以直接用動詞原形開頭，通常省略主詞 `you`。要提醒對方別做某事，可以用 `Don't` 加動詞原形。",
    caption: "用祈使句寫簡短的指示",
    patterns: [
      { label: "正面指示", form: "動詞原形 + 其餘資訊", example: "Scan your library card.", zh: "請掃描你的借書證。" },
      { label: "提醒別做", form: "`Don't` + 動詞原形", example: "Don't close this window.", zh: "請別關閉這個視窗。" },
      { label: "加上禮貌用語", form: "`Please` + 動詞原形", example: "Please wait here.", zh: "請在這裡等候。" },
    ],
    note: "`Don't` 是 `do not`。正式告示常用全寫 `Do not`，也可以在指示開頭加 `please`。",
    comparisons: [
      { title: "描述動作和直接給指示", lines: [["說明自己的習慣", "I scan my library card first."], ["請使用者做一步操作", "Scan your library card first."]],
        explanation: "描述習慣時，句子寫出主詞 `I`。操作指示直接用 `Scan` 開頭，也把 `my card` 改成使用者的 `your card`。" },
      { title: "按下按鈕和請勿按下按鈕", lines: [["指示動作", "Press the green button."], ["提醒避免動作", "Don't press the red button."]],
        explanation: "兩句都用原形 `press`。否定指示在動詞前加 `Don't`。" },
    ],
  },
  practice: [
    {
      id: "grammar-instruction-scan", title: "寫下借書的第一步",
      prompt: "填入 `scan` 的適當形式，完成一個操作指示。`___ your library card first.`",
      accept: [/^(?:scan|scan your library card first)$/u], model: "Scan",
      explanation: "祈使句可直接以動詞原形 `Scan` 開頭。", retry: "這是給讀者的指示，請用 `scan` 的原形。",
    },
    {
      id: "grammar-instruction-do-not-close", title: "提醒使用者別關閉視窗",
      prompt: "哪一句能表示「請別關閉這個視窗」？",
      options: [["close-it", "Close this window, please.", ""], ["do-not-close", "Please don't close this window.", ""], ["do-not-closing", "Please don't closing this window.", ""]],
      accept: ["do-not-close"], model: "Please don't close this window.",
      explanation: "`don't` 之後接原形 `close`。`please` 讓提醒更有禮貌。", retry: "找出有 `don't`，而且後面接動詞原形的句子。",
    },
    {
      id: "grammar-instruction-press", title: "請讀者按下綠色按鈕",
      prompt: "用祈使句寫「請按下綠色按鈕」。使用 `press` 和 `please`。",
      accept: [/^(?:please press the green button|press the green button please)$/u], model: "Please press the green button.",
      explanation: "用動詞原形 `press` 給指示，`please` 可以放在句首或句尾。", retry: "可以用 `Please press` 開頭，再寫出要按的按鈕。",
    },
  ],
  final: {
    id: "grammar-instruction-kiosk-sign", title: "寫一張自助報到機操作卡", multiline: true,
    artifact: { type: "card", title: "Self Check-in", lines: ["1. Green button", "2. Red button: staff only"] },
    prompt: "用兩句英文提醒使用者，先寫「按下綠色按鈕」，再寫「不要按紅色按鈕」。兩句都用 `press`，可加 `please`。",
    accept: [/^(?:please )?press the green button(?: first)?(?: please)? (?:please )?do not press the red button(?: please)?$/u],
    model: "Press the green button. Don't press the red button.",
    explanation: "第一句直接以原形 `Press` 給指示。第二句用 `Don't press` 提醒對方不要按紅色按鈕。",
    retry: "第一句要指示按綠色按鈕，第二句要用 `Don't press` 或 `Do not press` 提醒別按紅色按鈕。",
  },
};

const rules = {
  id: "grammar-must-not-dont-have-to",
  number: 24,
  title: "must not／don't have to：禁止和不必",
  scene: "向朋友轉述參觀須知",
  goal: "分清規則裡的禁止事項和可自行決定的事，再用英文轉述。",
  minutes: 8,
  grammar: {
    context: "你和朋友要去看展。展場禁止用閃光燈拍照，但預約由訪客自己決定。",
    examples: [
      { speaker: "你", en: "You must not use flash in the gallery.", zh: "在展間不得使用閃光燈。" },
      { speaker: "你", en: "You don't have to book in advance.", zh: "你不用事先預約。" },
    ],
    rule: "`must not` 表示禁止做某事。`don't have to` 表示沒有義務做，自己可以決定要不要做。兩個句型後面都接動詞原形。",
    caption: "用英文分清禁止、選擇和必要事項",
    patterns: [
      { label: "不可以做", form: "`must not` + 動詞原形", example: "You must not use flash.", zh: "你不得使用閃光燈。" },
      { label: "做不做都可以", form: "`don't have to` + 動詞原形", example: "You don't have to book in advance.", zh: "你不用事先預約。" },
      { label: "必須做", form: "`have to` + 動詞原形", example: "You have to show your ticket.", zh: "你必須出示票券。" },
    ],
    note: "`mustn't` 是 `must not` 的縮寫。看到 `optional` 時，表示那件事可自行決定，可以用 `don't have to` 轉述。",
    comparisons: [
      { title: "相同動作，規則可以完全不同", lines: [["禁止使用", "You must not use the lockers."], ["可以自由決定", "You don't have to use the lockers."]],
        explanation: "第一句禁止使用置物櫃。第二句表示用置物櫃是可選的。" },
      { title: "把必須改成不必", lines: [["規定要做", "You have to book a seat."], ["沒有規定一定要做", "You don't have to book a seat."]],
        explanation: "在 `have to` 前加 `don't`，就從「必須訂位」變成「可以自己決定要不要訂位」。" },
    ],
  },
  practice: [
    {
      id: "grammar-rules-must-not", title: "轉述展間禁止使用閃光燈",
      prompt: "告示寫 `No flash photography.`。選出意思相符的說法。",
      options: [["optional", "You don't have to use flash.", ""], ["required", "You have to use flash.", ""], ["prohibited", "You must not use flash.", ""]],
      accept: ["prohibited"], model: "You must not use flash.",
      explanation: "告示明定不可用閃光燈，`must not` 能傳達這項禁止規定。", retry: "告示禁止使用閃光燈。找出能表達「不可以」的句型。",
    },
    {
      id: "grammar-rules-optional", title: "告訴朋友預約是可選的",
      prompt: "用 `don't have to` 或其全寫和 `book in advance`，說「你不用事先預約」。",
      accept: [/^you do not have to book in advance$/u], model: "You don't have to book in advance.",
      explanation: "`don't have to` 表示可以預約，也可以直接到現場。", retry: "用 `You don't have to` 開頭，再接上 `book in advance`。",
    },
    {
      id: "grammar-rules-contrast-lockers", title: "分清兩條置物櫃規則",
      prompt: "朋友問置物櫃是不是一定要用。哪一句表示「置物櫃可用可不用」？",
      options: [["optional", "You don't have to use a locker.", ""], ["prohibited", "You mustn't use a locker.", ""], ["required", "You have to use a locker.", ""]],
      accept: ["optional"], model: "You don't have to use a locker.",
      explanation: "`don't have to` 表示可用可不用。`mustn't` 表示不准用。", retry: "這裡描述可以自由選擇的做法。找出表示「不必」的句型。",
    },
  ],
  final: {
    id: "grammar-rules-workshop-notice", title: "轉述工作坊的兩條規則", multiline: true,
    artifact: { type: "notice", title: "Workshop Rules", lines: ["Video recording: prohibited", "Bringing a notebook: optional"] },
    prompt: "用兩句英文轉述。先用 `must not` 或 `mustn't` 說不得錄影（`record video`），再用 `don't have to` 或其全寫說不必帶筆記本（`bring a notebook`）。",
    accept: [/^you (?:must not|mustn't) record (?:any )?videos?(?: here)? (?:and )?you do not have to bring (?:a|your own|your) notebook$/u],
    model: "You must not record video. You don't have to bring a notebook.",
    explanation: "錄影受禁止，所以用 `must not`。筆記本可帶可不帶，所以用 `don't have to`。",
    retry: "第一句對應 `prohibited`，第二句對應 `optional`。檢查兩句是否用了不同的句型。",
  },
};

const conditions = {
  id: "grammar-first-conditional",
  number: 25,
  title: "第一類條件句：用 if 和 will 提出備案",
  scene: "和朋友確認戶外聚會的雨天備案",
  goal: "用 `if` 說明可能發生的情況，並用 `will` 說明到時候會怎麼做。",
  minutes: 9,
  grammar: {
    context: "你和朋友打算在公園野餐，但明天下午可能下雨。你們先約好遇到下雨時要去哪裡。",
    examples: [
      { speaker: "朋友", en: "What will we do if it rains tomorrow?", zh: "如果明天下雨，我們要怎麼辦？" },
      { speaker: "你", en: "If it rains, we'll meet at the cafe instead.", zh: "如果下雨，我們就改在咖啡店碰面。" },
    ],
    rule: "談未來可能發生的情況時，可以用 `if` 加現在簡單式說條件，再用 `will` 加動詞原形說結果或安排。",
    caption: "說出可能發生的情況和對應的安排",
    patterns: [
      { label: "先說條件", form: "`If` + 現在簡單式，主詞 + `will` + 動詞原形", example: "If it rains, we'll meet at the cafe.", zh: "如果下雨，我們就會在咖啡店碰面。" },
      { label: "先說安排", form: "主詞 + `will` + 動詞原形 + `if` + 現在簡單式", example: "We'll meet at the cafe if it rains.", zh: "如果下雨，我們就會在咖啡店碰面。" },
      { label: "問怎麼應變", form: "`What will we do if` + 現在簡單式？", example: "What will we do if the park closes?", zh: "如果公園關閉，我們要怎麼辦？" },
    ],
    note: "`if` 子句放句首時，書寫時通常加逗號。放在安排後面時，通常可直接接上。",
    comparisons: [
      { title: "將兩個動詞放進對應的子句", lines: [["條件", "If it rains, …"], ["應變安排", "… we'll meet at the cafe."]],
        explanation: "`if` 子句用現在簡單式 `rains`。`we'll meet` 是下雨時才會採取的安排。" },
      { title: "原因已知，或情況還不確定", lines: [["因為正在下雨", "We're going inside because it's raining."], ["如果等一下下雨", "We'll go inside if it rains."]],
        explanation: "`because` 交代已知的原因。`if` 表示還不確定會不會發生的條件。" },
    ],
  },
  practice: [
    {
      id: "grammar-condition-rains", title: "補上雨天備案的條件",
      prompt: "用現在簡單式填入 `rain` 的適當形式。`If it ___, we'll meet at the cafe.`",
      accept: [/^(?:rains|if it rains we will meet at the caf[eé])$/u], model: "rains",
      explanation: "`if` 子句用現在簡單式，主詞是 `it`，用 `rains`。", retry: "這裡填現在簡單式，想想動詞接在 `it` 後面的字尾。",
    },
    {
      id: "grammar-condition-will-take", title: "公車客滿時改搭計程車",
      prompt: "用 `will` 和 `take` 填入空格，寫出公車客滿時打算採取的行動。`If the bus is full, we ___ a taxi.`",
      accept: [/^(?:will take|if the bus is full we will take a taxi)$/u], model: "will take",
      explanation: "條件是 `the bus is full`，對應的安排用 `will` 加原形 `take`。", retry: "把 `will` 放在結果子句中，再直接接 `take`。",
    },
    {
      id: "grammar-condition-result-first", title: "找出先說備案的條件句",
      prompt: "想說「如果下雨，我們就改去室內」。選出先說安排、再交代條件，並符合這課句型的句子。",
      options: [["condition-first", "If it rains, we'll go inside.", ""], ["result-first", "We'll go inside if it rains.", ""], ["will-twice", "We'll go inside if it will rain.", ""]],
      accept: ["result-first"], model: "We'll go inside if it rains.",
      explanation: "這句先說 `We'll go inside`，接著用 `if it rains` 交代會採取這個安排的條件。", retry: "找出由 `We'll go inside` 開頭，並在 `if` 後使用現在簡單式的句子。",
    },
  ],
  final: {
    id: "grammar-condition-train-backup", title: "傳出一則交通備案訊息",
    artifact: { type: "card", title: "Travel Backup Plan", lines: ["Check: Is the train late?", "Backup: Take the bus"] },
    prompt: "用一句英文告訴朋友「如果火車誤點，我們就搭公車」。用 `if`、現在簡單式和 `will`。可以先寫條件，也可以先寫備案。",
    accept: [/^(?:if (?:the|our) train is (?:late|delayed) we will (?:take|catch|get) (?:the|a) bus|we will (?:take|catch|get) (?:the|a) bus if (?:the|our) train is (?:late|delayed))$/u],
    model: "If the train is late, we'll take the bus.",
    explanation: "`if the train is late` 說明何時需要改搭，`we'll take the bus` 說明備案。",
    retry: "先找出誤點這個條件，寫成 `if the train is late`，再用 `we will` 寫搭公車的安排。",
  },
  relatedLesson: "directions-transit",
};

export const grammarUpdatesAndInstructions = [duration, taskStatus, imperatives, rules, conditions];
