const presentPassive = {
  id: "grammar-present-passive",
  number: 31,
  title: "現在式被動語態：說明服務流程與例行安排",
  scene: "向新志工說明服務台的例行工作",
  goal: "用 `is` 或 `are` 加過去分詞，說明用品如何處理或服務何時提供。",
  minutes: 9,
  grammar: {
    context: "你帶新志工認識服務台，告訴他活動手冊每天放在哪裡，以及名牌如何準備。",
    examples: [
      { speaker: "你", en: "The activity guide is kept at the front desk.", zh: "活動手冊放在服務台。" },
      { speaker: "你", en: "Name tags are printed every morning.", zh: "名牌每天早上都會印好。" },
    ],
    rule: "介紹例行安排時，可以先說受到動作的人或物。`be` 用現在式，後面接過去分詞。這課的單數名詞接 `is`，複數名詞接 `are`。",
    caption: "說明平常怎麼處理服務用品",
    patterns: [
      { label: "單數名詞", form: "單數名詞 + `is` + 過去分詞", example: "The activity guide is kept at the front desk.", zh: "活動手冊放在服務台。" },
      { label: "複數名詞", form: "複數名詞 + `are` + 過去分詞", example: "Name tags are printed every morning.", zh: "名牌每天早上都會印好。" },
      { label: "問平常在哪裡發放", form: "`Where are` + 複數名詞 + 過去分詞？", example: "Where are the maps handed out?", zh: "地圖在哪裡發放？" },
    ],
    note: "第 30 課用 `was` 或 `were` 回報一次過去事件。說例行安排時把 `be` 改成現在式，過去分詞可保持相同，例如 `was printed` 和 `is printed`。",
    comparisons: [
      { title: "每週作業和上週的一次作業", lines: [["每週都寄", "The schedule is sent every Monday."], ["上週一寄過", "The schedule was sent last Monday."]],
        explanation: "`is sent` 搭配 `every Monday` 說例行作業。`was sent` 搭配 `last Monday` 回報過去的一次作業。" },
      { title: "從工作人員或物品說起", lines: [["工作人員做什麼", "Staff hand out maps here."], ["地圖在哪裡發放", "Maps are handed out here."]],
        explanation: "第一句以 `Staff` 為主詞。第二句先說 `Maps`，用 `are handed out` 說明發放地點。" },
    ],
  },
  practice: [
    {
      id: "grammar-present-passive-guide-is", title: "說明手冊放在哪裡",
      prompt: "填入 `is` 或 `are`。`The activity guide ___ kept at the front desk.`",
      accept: [/^(?:is|the activity guide is kept at the front desk)$/u], model: "is",
      explanation: "`the activity guide` 指一本手冊，用 `is kept`。", retry: "先看主詞 `the activity guide` 是單數還是複數。",
    },
    {
      id: "grammar-present-passive-tags-printed", title: "說明名牌每天早上都會印好",
      prompt: "選出用現在式被動語態說名牌每天早上印製的句子。",
      options: [["are-print", "Name tags are print every morning.", ""], ["are-printed", "Name tags are printed every morning.", ""], ["is-printed", "Name tags is printed every morning.", ""]],
      accept: ["are-printed"], model: "Name tags are printed every morning.",
      explanation: "複數的 `name tags` 搭配 `are`，其後接過去分詞 `printed`。", retry: "找出以 `are` 搭配 `print` 的過去分詞的句子。",
    },
    {
      id: "grammar-present-passive-where-maps", title: "問地圖在哪裡發放",
      prompt: "把 `The maps are handed out here.` 改成問發放地點的完整英文問句，以 `Where` 開頭。",
      accept: [/^where are (?:the )?maps handed out$/u], model: "Where are the maps handed out?",
      explanation: "用 `Where` 問地點，把 `are` 移到 `the maps` 前面。", retry: "問句可以用 `Where are the maps` 開頭，保留過去分詞 `handed out`。",
    },
  ],
  final: {
    id: "grammar-present-passive-museum-checkin", title: "說明博物館入場流程", multiline: true,
    artifact: { type: "card", title: "Museum Entry", lines: ["Tickets: check at the entrance", "Audio guide: pick up at the front desk"] },
    prompt: "用現在式被動語態介紹兩個步驟。先用 `check` 說票券在入口查驗，再用 `pick up` 說語音導覽機在服務台領取。",
    accept: [/^(?:(?:(?:your|the) )?tickets are|(?:your|the|a) ticket is) checked at the (?:main )?entrance (?:and )?(?:(?:an|the|your) audio guide is|(?:(?:the|your) )?audio guides are) picked up (?:at|from) the (?:front|information|service) desk$/u],
    model: "Your ticket is checked at the entrance. Audio guides are picked up at the front desk.",
    explanation: "單數 `your ticket` 配 `is checked`。複數 `audio guides` 配 `are picked up`。", retry: "先用 `Your ticket is checked` 介紹驗票位置，再用 `Audio guides are picked up` 介紹領取位置。",
  },
  relatedLesson: "activity-registration",
};

const suitability = {
  id: "grammar-too-to-enough-to",
  number: 32,
  title: "too … to／… enough to：說明能否做到",
  scene: "在郵局判斷包裹能不能寄",
  goal: "用 `too + 形容詞 + to` 說明阻礙，用 `形容詞 + enough + to` 說明已達到條件。",
  minutes: 8,
  grammar: {
    context: "你在郵局整理兩個包裹。一箱太重，無法用原本選的方式寄出。另一箱夠小，放得進寄件櫃。",
    examples: [
      { speaker: "店員", en: "This box is too heavy to mail at that rate.", zh: "這箱太重，不能用那個費率寄。" },
      { speaker: "店員", en: "The other box is small enough to fit in the locker.", zh: "另一箱夠小，放得進寄件櫃。" },
    ],
    rule: "用 `too` 加形容詞，再接 `to` 和原形動詞，表示某種程度造成阻礙。用形容詞加 `enough`，再接 `to` 和原形動詞，表示程度達到做某事的條件。",
    caption: "說明哪個條件影響後面的動作",
    patterns: [
      { label: "程度太高，做不到", form: "`too` + 形容詞 + `to` + 動詞原形", example: "This bag is too heavy to carry.", zh: "這個袋子太重，提不動。" },
      { label: "程度達到，做得到", form: "形容詞 + `enough to` + 動詞原形", example: "This bag is light enough to carry.", zh: "這個袋子夠輕，提得動。" },
      { label: "程度還沒達到", form: "`not` + 形容詞 + `enough to` + 動詞原形", example: "This bag is not big enough to hold the box.", zh: "這個袋子不夠大，裝不下箱子。" },
    ],
    note: "第 28 課的 `enough water` 把 `enough` 放在名詞前。和形容詞搭配時，放在形容詞後，如 `small enough`。",
    comparisons: [
      { title: "同一個動作做得到或做不到", lines: [["太重而提不動", "It is too heavy to carry."], ["夠輕而提得動", "It is light enough to carry."]],
        explanation: "第一句的 `too heavy` 交代阻礙。第二句的 `light enough` 說重量符合需求。" },
      { title: "說夠小或數量足夠", lines: [["形容詞", "a box small enough to fit"], ["名詞", "enough boxes for the books"]],
        explanation: "`small enough` 形容尺寸，`enough boxes` 交代箱子的數量。" },
    ],
  },
  practice: [
    {
      id: "grammar-suitability-too-heavy", title: "指出箱子太重，提不動",
      prompt: "選出表示「這個箱子太重，提不動」的句子。",
      options: [["light-enough", "This box is light enough to carry.", ""], ["too-heavy", "This box is too heavy to carry.", ""], ["heavy-too", "This box is heavy too to carry.", ""]],
      accept: ["too-heavy"], model: "This box is too heavy to carry.",
      explanation: "`too heavy to carry` 把提不動的原因放在 `too` 和 `to` 中間。", retry: "找 `too` 在形容詞前，`to carry` 在形容詞後的句子。",
    },
    {
      id: "grammar-suitability-small-enough", title: "說明箱子放得進寄件櫃",
      prompt: "用 `small` 和 `enough` 填空。`The box is ___ to fit in the locker.`",
      accept: [/^(?:small enough|the box is small enough to fit in the locker)$/u], model: "small enough",
      explanation: "`enough` 放在形容詞 `small` 後。`small enough to fit` 表示夠小而放得下。", retry: "先放形容詞 `small`，再放表示程度足夠的 `enough`。",
    },
    {
      id: "grammar-suitability-not-big-enough", title: "告訴朋友袋子裝不下箱子",
      prompt: "用 `not`、`big`、`enough` 和 `hold` 寫成完整句，說「這個袋子不夠大，裝不下箱子」。",
      accept: [/^(?:the|this) bag (?:is not|isn't) big enough to hold (?:the|this) box$/u], model: "This bag isn't big enough to hold the box.",
      explanation: "`isn't big enough` 表示尺寸不足，`to hold the box` 交代做不到的事。", retry: "用 `isn't big enough to` 或 `is not big enough to` 把尺寸和要做的事接起來。",
    },
  ],
  final: {
    id: "grammar-suitability-pick-a-suitcase", title: "幫朋友比較兩個行李箱", multiline: true,
    artifact: { type: "card", title: "Suitcase Check", lines: ["Blue: I can't lift it.", "Gray: I can carry it."] },
    prompt: "用兩個完整的分句比較行李箱。先用 `too … to` 和 `lift` 說藍色行李箱太重，拿不起來。再用 `… enough to` 和 `carry` 說灰色行李箱夠輕，可以提著走。",
    accept: [/^(?:the|this) blue (?:suitcase|one) is too heavy (?:for me )?to lift (?:but )?(?:the|this) gr[ae]y (?:suitcase|one) is light enough (?:for me )?to carry$/u],
    model: "The blue suitcase is too heavy to lift. The gray suitcase is light enough to carry.",
    explanation: "`too heavy to lift` 說明障礙，`light enough to carry` 說明程度足以完成動作。", retry: "用 `the blue suitcase` 或 `this blue suitcase` 指出藍色行李箱，再用 `too heavy to lift` 說明重量。灰色行李箱也用 `the` 或 `this` 指出，再接 `is light enough to carry`。",
  },
  relatedLesson: "post-office-package",
};

const indirectQuestions = {
  id: "grammar-indirect-wh-questions",
  number: 33,
  title: "間接疑問句：用 Could you tell me …? 禮貌詢問",
  scene: "到陌生車站詢問設施和時間",
  goal: "把 `where` 或 `what time` 問句放在禮貌開頭後，調整成主詞在動詞前的語序。",
  minutes: 9,
  grammar: {
    context: "你第一次到這個車站，想向站務人員確認售票處的位置和下一班列車的發車時間。",
    examples: [
      { speaker: "你", en: "Could you tell me where the ticket office is?", zh: "可以告訴我售票處在哪裡嗎？" },
      { speaker: "你", en: "Do you know what time the next train leaves?", zh: "你知道下一班列車幾點開嗎？" },
    ],
    rule: "第 11 課練過直接問句。加上 `Could you tell me` 或 `Do you know` 之後，裡面仍用疑問詞引出資訊，但把主詞放在動詞前。原本問句用來倒裝的 `do` 或 `does` 省下，動詞依主詞變化。",
    caption: "把直接問句放進禮貌的問法",
    patterns: [
      { label: "以 `be` 問位置", form: "`where` + 主詞 + `is` 或 `are`", example: "Could you tell me where the ticket office is?", zh: "可以告訴我售票處在哪裡嗎？" },
      { label: "以一般動詞問時間", form: "`what time` + 主詞 + 動詞", example: "Do you know what time the next train leaves?", zh: "你知道下一班列車幾點開嗎？" },
      { label: "問哪個選項", form: "`which` + 名詞 + 主詞 + 動詞", example: "Could you tell me which bus I should take?", zh: "可以告訴我該搭哪班公車嗎？" },
    ],
    note: "句尾保留問號，因為整句仍是在問對方。先用熟悉的直接問句找出需要的資訊，再調整裡面那段的語序。",
    comparisons: [
      { title: "把 is 放回主詞後", lines: [["直接問", "Where is the ticket office?"], ["請對方告訴你", "Could you tell me where the ticket office is?"]],
        explanation: "加上禮貌開頭後，裡面用 `where the ticket office is`。" },
      { title: "把 does leave 改回 leaves", lines: [["直接問", "What time does the train leave?"], ["請對方告訴你", "Do you know what time the train leaves?"]],
        explanation: "`does` 原本用來形成直接問句，放入另一個問句後，就用主詞 `the train` 加 `leaves`。" },
    ],
  },
  practice: [
    {
      id: "grammar-indirect-location-order", title: "詢問售票處的位置",
      prompt: "選出開頭是 `Could you tell me` 且語序正確的句子。",
      options: [["is-first", "Could you tell me where is the ticket office?", ""], ["no-is", "Could you tell me where the ticket office?", ""], ["subject-first", "Could you tell me where the ticket office is?", ""]],
      accept: ["subject-first"], model: "Could you tell me where the ticket office is?",
      explanation: "在 `where` 後先放主詞 `the ticket office`，再放 `is`。", retry: "檢查 `is` 在主詞 `the ticket office` 的前面還是後面。",
    },
    {
      id: "grammar-indirect-train-leaves", title: "詢問下一班列車幾點開",
      prompt: "用 `leave` 的適當形式填空。`Do you know what time the next train ___?`",
      accept: [/^(?:leaves|do you know what time the next train leaves)$/u], model: "leaves",
      explanation: "裡面用 `the next train` 加 `leaves`，動詞配合單數主詞。", retry: "找出現在簡單式的第三人稱單數形式。",
    },
    {
      id: "grammar-indirect-which-bus", title: "確認自己應該搭哪班公車",
      prompt: "以 `Could you tell me` 開頭，改寫 `Which bus should I take?`。",
      accept: [/^could you (?:please )?tell me which bus i should take(?: please)?$/u], model: "Could you tell me which bus I should take?",
      explanation: "用 `which bus` 引出要問的內容，裡面採 `I should take` 的語序。", retry: "保留 `which bus`，再把 `I` 放在 `should` 前。",
    },
  ],
  final: {
    id: "grammar-indirect-library-hours", title: "在圖書館禮貌詢問閉館時間",
    artifact: { type: "card", title: "Library Information", lines: ["Ask about: closing time today", "Start with: Could you tell me"] },
    prompt: "以 `Could you tell me` 開頭，用 `what time` 和 `close` 向館員詢問圖書館今天幾點關門。",
    accept: [/^could you (?:please )?tell me what time (?:the|this) library closes today(?: please)?$/u],
    model: "Could you tell me what time the library closes today?",
    explanation: "把 `the library` 放在 `closes` 前。整句用 `Could you tell me` 禮貌詢問。", retry: "`what time` 後先寫 `the library`，再寫 `closes today`。",
  },
  relatedLesson: "directions-transit",
};

const futureTimeClauses = {
  id: "grammar-future-time-clauses",
  number: 34,
  title: "未來時間子句：用 when／before／after 安排行動順序",
  scene: "和朋友約好何時聯絡和集合",
  goal: "用 `when`、`before`、`after` 說明行動的時間，並用 `will` 交代接下來要做的事。",
  minutes: 9,
  grammar: {
    context: "你和朋友打算到展場碰面。你答應出門前傳訊息，到了再打電話。",
    examples: [
      { speaker: "你", en: "I'll text you before I leave home.", zh: "我出門前會傳訊息給你。" },
      { speaker: "你", en: "I'll call you when I get to the venue.", zh: "我到場時會打電話給你。" },
    ],
    rule: "在這類未來安排裡，可以用 `will` 說答應做的事。表示那件事何時發生的 `when`、`before` 或 `after` 子句，通常用現在簡單式。",
    caption: "說明另一個動作何時發生",
    patterns: [
      { label: "到了就聯絡", form: "安排 + `when` + 現在簡單式", example: "I'll call you when I get to the venue.", zh: "我到場時會打電話給你。" },
      { label: "出門前先聯絡", form: "安排 + `before` + 現在簡單式", example: "I'll text you before I leave home.", zh: "我出門前會傳訊息給你。" },
      { label: "活動結束後再見面", form: "`After` + 現在簡單式，安排", example: "After the show ends, we'll meet by the exit.", zh: "表演結束後，我們會在出口旁碰面。" },
    ],
    note: "把時間子句放在句首時，書寫上通常用逗號隔開。也可以沿用第 33 課的間接問法說 `Do you know when the train will arrive?`。那句的 `when` 是在問「何時」，因此可以保留 `will arrive`。",
    comparisons: [
      { title: "時間詞一換，事情的順序就改變", lines: [["先聯絡再出門", "I'll text you before I leave."], ["先出門再聯絡", "I'll text you after I leave."]],
        explanation: "`before` 表示傳訊息在出門前，`after` 表示在出門後。" },
      { title: "用 when 說何時，用 if 設定條件", lines: [["約好抵達時打電話", "I'll call you when I arrive."], ["有誤點才打電話", "I'll call you if the train is late."]],
        explanation: "`when` 以抵達為時間點。`if` 說明誤點時才要採取的行動，呼應第 25 課的備案句型。" },
    ],
  },
  practice: [
    {
      id: "grammar-future-time-when-arrives", title: "說到貨時會通知朋友",
      prompt: "用現在簡單式填入 `arrive` 的適當形式。`I'll text you when the package ___.`",
      accept: [/^(?:arrives|i will text you when the package arrives)$/u], model: "arrives",
      explanation: "在時間子句裡用現在簡單式。`the package` 是單數，所以用 `arrives`。", retry: "在 `when` 後看主詞 `the package`，選現在簡單式的字尾。",
    },
    {
      id: "grammar-future-time-before-leave", title: "說會先傳訊息再出門",
      prompt: "選出表示「我出門前會傳訊息給你」的句子。",
      options: [["after", "I'll text you after I leave home.", ""], ["before", "I'll text you before I leave home.", ""], ["before-will", "I'll text you before I will leave home.", ""]],
      accept: ["before"], model: "I'll text you before I leave home.",
      explanation: "先傳訊息再出門，用 `before I leave home` 表示時間。", retry: "要先傳訊息，用 `before`，再接現在簡單式 `I leave home`。",
    },
    {
      id: "grammar-future-time-after-show", title: "確認表演結束後在哪裡碰面",
      prompt: "填入 `after` 或 `before`。要在表演結束後碰面。`___ the show ends, we'll meet by the exit.`",
      accept: [/^(?:after|after the show ends we will meet by the exit)$/u], model: "after",
      explanation: "先等表演結束，再在出口旁碰面，因此用 `after`。", retry: "先決定哪一件事會先發生，再選表示「之後」的字。",
    },
  ],
  final: {
    id: "grammar-future-time-library-call", title: "寫一則抵達後聯絡的簡訊",
    artifact: { type: "message", title: "Library Meetup", lines: ["To: Mia", "Arrive at the library → Call Mia"] },
    prompt: "用 `when` 和 `will` 寫一句給米雅的英文簡訊，說你到圖書館時會打電話給她。可以先寫抵達，也可以先寫打電話。",
    accept: [/^(?:(?:hi|hey|hello) mia )?(?:i will call you when i (?:get to|arrive at|reach) the library|when i (?:get to|arrive at|reach) the library i will call you)$/u],
    model: "I'll call you when I get to the library.",
    explanation: "`I'll call you` 表示承諾，`when I get to the library` 交代打電話的時間。", retry: "用 `I will call you` 說明會打電話，並用 `when I get to the library` 補上時機。",
  },
  relatedLesson: "invitations-reschedule",
};

const secondConditional = {
  id: "grammar-second-conditional",
  number: 35,
  title: "第二類條件句：用 if 和 would 談假想情況",
  scene: "想像多一天休假會怎麼安排",
  goal: "用 `if` 加過去式引出假想條件，再用 `would` 加動詞原形說明你會怎麼做。",
  minutes: 9,
  grammar: {
    context: "午休時，朋友聊起如果這個週末多放一天假，大家會想去哪裡。你們在想像另一種情況。",
    examples: [
      { speaker: "朋友", en: "What would you do if you had an extra day off?", zh: "如果你多放一天假，你會做什麼？" },
      { speaker: "你", en: "If I had an extra day off, I'd go to the beach.", zh: "如果多放一天假，我會去海邊。" },
    ],
    rule: "想像和目前不太一樣的情況，可以用 `if` 加過去式說假想條件，再用 `would` 加動詞原形說假想結果。條件裡的過去式在這裡表示假設，時間可以指現在或將來。",
    caption: "說出假想條件下的安排",
    patterns: [
      { label: "先說假想條件", form: "`If` + 過去式，主詞 + `would` + 動詞原形", example: "If I had an extra day off, I would go to the beach.", zh: "如果我多放一天假，我會去海邊。" },
      { label: "先說想做的事", form: "主詞 + `would` + 動詞原形 + `if` + 過去式", example: "I'd walk to work if I lived closer.", zh: "如果我住得更近，我會走路上班。" },
      { label: "問對方會怎麼做", form: "`What would you do if` + 過去式？", example: "What would you do if you had more free time?", zh: "如果你有更多空閒時間，你會做什麼？" },
    ],
    note: "`I'd go` 的 `I'd` 是 `I would` 的縮寫。這課用 `had`、`lived` 來練習過去式，不涉及 `be` 的假設用法。",
    comparisons: [
      { title: "依說話者怎麼看條件選句型", lines: [["可能有一天空檔，先說安排", "If I have a day off, I'll go to the beach."], ["假想多一天空檔", "If I had a day off, I'd go to the beach."]],
        explanation: "第 25 課的 `have` 和 `will` 用於可能實現的安排。這裡的 `had` 和 `would` 邀請對方想像一種情況。" },
      { title: "同一個假設可以先說條件或結果", lines: [["條件在前", "If I lived closer, I'd walk to work."], ["結果在前", "I'd walk to work if I lived closer."]],
        explanation: "兩句都用 `if I lived closer` 設定條件，再用 `I'd walk` 說自己會怎麼做。" },
    ],
  },
  practice: [
    {
      id: "grammar-hypothetical-had-time", title: "寫出有更多時間的假想條件",
      prompt: "用 `have` 的過去式填空。`If I ___ more free time, I'd read more.`",
      accept: [/^(?:had|if i had more free time i would read more)$/u], model: "had",
      explanation: "`had` 是 `have` 的過去式，這裡用來引出假想條件。", retry: "找出 `have` 的過去式，放在 `if I` 後面。",
    },
    {
      id: "grammar-hypothetical-would-walk", title: "想像住得更近會怎麼上班",
      prompt: "選出第二類條件句「如果我住得更近，我會走路上班」。",
      options: [["will-walk", "If I live closer, I'll walk to work.", ""], ["would-walk", "If I lived closer, I'd walk to work.", ""], ["would-to-walk", "If I lived closer, I'd to walk to work.", ""]],
      accept: ["would-walk"], model: "If I lived closer, I'd walk to work.",
      explanation: "假想條件用 `if I lived closer`，結果用 `I'd walk`，也就是 `I would walk`。", retry: "找出條件用 `lived`，結果用 `would` 接動詞原形的句子。",
    },
    {
      id: "grammar-hypothetical-question-time", title: "問朋友有更多空閒時間會做什麼",
      prompt: "把 `If you had more free time, you would …` 改寫成完整問句，用 `What would you do` 開頭。",
      accept: [/^what would you do if you had more (?:free|spare) time$/u], model: "What would you do if you had more free time?",
      explanation: "`What would you do` 問會做什麼，`if you had more free time` 保留假想條件。", retry: "先寫 `What would you do`，再接 `if you had more free time`。",
    },
  ],
  final: {
    id: "grammar-hypothetical-free-saturday", title: "回覆朋友你的假想週六計畫",
    artifact: { type: "message", title: "Weekend Chat", lines: ["Imagine a free Saturday", "Your choice: visit the science museum"] },
    prompt: "用第二類條件句寫一句英文，說如果週六放假，你會去參觀科學博物館。條件用 `have Saturday off` 的過去式，結果用 `would` 和 `visit`。條件或結果都可以放在句首。",
    accept: [/^(?:if i had saturday off i would visit the science museum|i would visit the science museum if i had saturday off)$/u],
    model: "If I had Saturday off, I'd visit the science museum.",
    explanation: "`had Saturday off` 設定假想條件。`I'd visit` 說出你在那種情況下會做的事。", retry: "用 `if I had Saturday off` 設定條件，再用 `I would visit` 說會去哪裡。",
  },
};

export const grammarServiceAndPlans = [presentPassive, suitability, indirectQuestions, futureTimeClauses, secondConditional];
