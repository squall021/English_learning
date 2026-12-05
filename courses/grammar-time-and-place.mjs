const thereIsAre = {
  id: "grammar-there-is-are",
  number: 7,
  title: "There is／There are 與地點",
  scene: "在捷運站指路",
  goal: "用 `There is` 或 `There are` 說明某個地點有什麼，並說出它的位置。",
  minutes: 9,
  grammar: {
    context: "活動志工在車站服務台，向旅客介紹洗手間和電梯的位置。",
    examples: [
      { speaker: "志工", en: "There's a restroom next to the stairs.", zh: "樓梯旁有一間洗手間。" },
      { speaker: "志工", en: "There are two elevators across from the entrance.", zh: "入口對面有兩部電梯。" },
    ],
    rule: "說某處有一個可數的東西時，用 `There is`。兩個或更多用 `There are`。地點可以放在句尾。",
    caption: "說明設施數量和位置",
    patterns: [
      { label: "一個設施", form: "`There is` + 單數名詞", example: "There is a restroom next to the stairs.", zh: "樓梯旁有一間洗手間。" },
      { label: "兩個以上", form: "`There are` + 複數名詞", example: "There are two elevators across from the entrance.", zh: "入口對面有兩部電梯。" },
      { label: "補充相對位置", form: "`next to`／`across from`／`between`", example: "There's a shop between the two exits.", zh: "兩個出口中間有一間店。" },
    ],
    note: "口語常把 `There is` 縮成 `There's`。`next to` 是「在旁邊」，`across from` 是「在對面」。",
    comparisons: [
      { title: "隨著數量選 is 或 are", lines: [["一部電梯", "There is an elevator."], ["兩部電梯", "There are two elevators."]],
        explanation: "先看名詞是一部電梯還是兩部電梯，再決定用 `is` 或 `are`。" },
      { title: "旁邊和對面是不同方向", lines: [["就在旁邊", "next to the entrance"], ["在入口對面", "across from the entrance"]],
        explanation: "指路時選對位置詞，對方才知道要往哪裡看。" },
    ],
  },
  practice: [
    {
      id: "grammar-there-a-restroom", title: "指出一間洗手間",
      prompt: "填入 `is` 或 `are`。`There ___ a restroom next to the stairs.`",
      accept: [/^(?:is|there is a restroom next to the stairs)$/u], model: "is",
      explanation: "`a restroom` 表示一間洗手間，用 `There is`。", retry: "看空格後面的 `a restroom`，它指的是一間洗手間。",
    },
    {
      id: "grammar-there-two-lifts", title: "說入口對面有兩部電梯",
      prompt: "選出符合位置和數量的句子。",
      options: [
        ["is-across", "There is two elevators across from the entrance.", ""],
        ["are-next", "There are two elevators next to the entrance.", ""],
        ["are-across", "There are two elevators across from the entrance.", ""],
      ],
      accept: ["are-across"], model: "There are two elevators across from the entrance.",
      explanation: "兩部電梯用 `There are`，入口對面用 `across from`。", retry: "確認數量是兩部，位置是「對面」。",
    },
    {
      id: "grammar-there-between", title: "描述兩個出口之間的位置",
      prompt: "填入位置詞。`There's a shop ___ the two exits.` 這間店在兩個出口中間。",
      accept: [/^(?:between|there is a shop between the two exits)$/u], model: "between",
      explanation: "`between the two exits` 表示在兩個出口之間。", retry: "題目說的是在兩處之間，回去找對應的位置詞。",
    },
  ],
  final: {
    id: "grammar-there-station-bus", title: "告訴旅客公車站在哪裡",
    artifact: { type: "station", title: "Station Exit Guide", lines: ["Exit 1 — Market", "Exit 2 — Bus Stop", "Exit 3 — Library"] },
    prompt: "指引一位旅客去搭公車。請用 `There is` 或 `There's` 寫出「二號出口旁有一個公車站」。",
    accept: [/^there is a bus stop (?:right |just )?(?:next to|beside|by) (?:the )?(?:exit (?:2|two)|(?:second|number (?:2|two)) exit)(?: at (?:the |this )?station)?$/u],
    model: "There's a bus stop next to Exit 2.",
    explanation: "一個公車站用 `There's a bus stop`，`next to Exit 2` 指二號出口旁邊。",
    retry: "先用 `There's a bus stop` 說這裡有公車站，再補上它和二號出口的位置。",
  },
  relatedLesson: "directions-transit",
};

const presentContinuous = {
  id: "grammar-present-continuous",
  number: 8,
  title: "現在進行式",
  scene: "回覆朋友現在在做什麼",
  goal: "用 `am`、`is` 或 `are` 加上 `-ing` 說明正在進行的動作。",
  minutes: 8,
  grammar: {
    context: "午休時，朋友傳訊息問你在哪裡、在做什麼。",
    examples: [
      { speaker: "朋友", en: "What are you doing right now?", zh: "你現在在做什麼？" },
      { speaker: "你", en: "I'm buying lunch. We're eating outside today.", zh: "我正在買午餐。我們今天要在外面吃。" },
    ],
    rule: "描述正在進行的動作時，先依主詞選 `am`、`is` 或 `are`，再接動詞的 `-ing` 形式。",
    caption: "現在進行式需要兩個部分",
    headings: ["主詞", "句型", "例句"],
    patterns: [
      { label: "`I`", form: "`am` + 動詞的 `-ing` 形式", example: "I am buying lunch.", zh: "我正在買午餐。" },
      { label: "`he`、`she`、`it`", form: "`is` + 動詞的 `-ing` 形式", example: "She is riding her bike.", zh: "她正在騎腳踏車。" },
      { label: "`you`、`we`、`they`", form: "`are` + 動詞的 `-ing` 形式", example: "They are waiting outside.", zh: "他們正在外面等。" },
    ],
    note: "記住這課的兩個拼法。`wait` 直接加 `-ing` 變成 `waiting`，`ride` 去掉字尾的 `e` 再加 `-ing`，變成 `riding`。",
    comparisons: [
      { title: "每天做的事與此刻做的事", lines: [["平常的習慣", "I take the bus to school."], ["正在做的事", "I'm waiting for the bus."]],
        explanation: "前一句交代平常怎麼去學校。後一句報告此刻在做什麼。" },
      { title: "有 ing 也要有 be 動詞", lines: [["漏掉 be 動詞", "They waiting outside."], ["完整說法", "They are waiting outside."]],
        explanation: "`they` 要搭配 `are`，再加上 `waiting`。" },
    ],
  },
  practice: [
    {
      id: "grammar-continuous-buying", title: "說自己正在買午餐",
      prompt: "選出「我正在買午餐」的完整句子。",
      options: [["buying-only", "I buying lunch.", ""], ["am-buying", "I am buying lunch.", ""], ["am-buy", "I am buy lunch.", ""]],
      accept: ["am-buying"], model: "I am buying lunch.",
      explanation: "`I` 搭配 `am`，後面用 `buying` 說明此刻的動作。", retry: "找出 `I am` 後面接 `buying` 的句子。",
    },
    {
      id: "grammar-continuous-riding", title: "說她正在騎腳踏車",
      prompt: "填入空格中的單字。`She is ___ (ride) her bike.`",
      accept: [/^(?:riding|she is riding her bike)$/u], model: "riding",
      explanation: "`ride` 去掉字尾的 `e`，加上 `-ing` 變成 `riding`。", retry: "想想 `ride` 在加 `-ing` 之前，字尾要做什麼變化。",
    },
    {
      id: "grammar-continuous-are-waiting", title: "說他們正在外面等",
      prompt: "填入合適的 be 動詞。`They ___ waiting outside.`",
      accept: [/^(?:are|they are waiting outside)$/u], model: "are",
      explanation: "主詞是 `they`，搭配 `are`。", retry: "先找主詞 `they`，再配上它的 be 動詞。",
    },
  ],
  final: {
    id: "grammar-continuous-bus-update", title: "傳訊息回報你正在等公車",
    artifact: { type: "message", title: "Message from Mia", lines: ["Hey! What are you doing right now?"] },
    prompt: "你人還在站牌等公車。請用現在進行式回一則簡短的英文訊息，讓朋友知道你正在等公車。",
    accept: [/^(?:(?:hi|hey|hello)(?: mia)? )?i am (?:still |just |currently )?waiting for (?:the |a |my )?bus(?: (?:right )?now| at the bus stop)?$/u],
    model: "I'm waiting for the bus.", explanation: "`I'm` 是 `I am`。加上 `waiting for the bus`，就能說出你正在等公車。",
    retry: "先寫 `I am` 或 `I'm`，再用 `waiting for the bus` 表達正在等公車。",
  },
};

const noticedTheLoss = String.raw`i (?:only )?(?:noticed|reali[sz]ed|found out)(?: (?:that )?(?:it|my bag|the bag) was (?:missing|gone))?`;

const pastSimple = {
  id: "grammar-past-simple",
  number: 9,
  title: "過去簡單式",
  scene: "向失物招領櫃檯說明經過",
  goal: "用 `was`、`were` 和常見動詞過去式，簡短說明已發生的事。",
  minutes: 10,
  grammar: {
    context: "有人把雨傘忘在市場。到了服務台，他說明東西最後在哪裡，以及後來做了什麼。",
    examples: [
      { speaker: "旅客", en: "I left my umbrella at the market yesterday.", zh: "我昨天把雨傘忘在市場了。" },
      { speaker: "旅客", en: "It was near the entrance. I called the market this morning.", zh: "它當時在入口附近。我今天早上打了電話到市場。" },
    ],
    rule: "說已經發生的事，可以用過去簡單式。`be` 要依主詞換成 `was` 或 `were`。其他動詞有規則和不規則兩種變化。",
    caption: "敘述過去的三種動詞形式",
    patterns: [
      { label: "過去的狀態或位置", form: "`was`／`were`", example: "The bag was under my seat.", zh: "包包當時在我的座位底下。" },
      { label: "規則動詞", form: "`call` → `called`", example: "I called the market this morning.", zh: "我今天早上打了電話到市場。" },
      { label: "不規則動詞", form: "`leave` → `left`", example: "I left my umbrella at the market.", zh: "我把雨傘忘在市場了。" },
    ],
    note: "過去式的 `be` 中，`I`、`he`、`she`、`it` 通常用 `was`，`you`、`we`、`they` 用 `were`。",
    comparisons: [
      { title: "動詞也要跟著時間改變", lines: [["平常會做", "I call the market every week."], ["昨天做過", "I called the market yesterday."]],
        explanation: "`yesterday` 指已過去的時間，因此把 `call` 改成過去式 `called`。" },
      { title: "注意不規則的 left", lines: [["漏改動詞", "I leave my bag on the bus yesterday."], ["說昨天發生的事", "I left my bag on the bus yesterday."]],
        explanation: "`leave` 的過去式是 `left`，用來交代包包昨天遺留在公車上。" },
    ],
  },
  practice: [
    {
      id: "grammar-past-was-were", title: "說包包和鑰匙當時的位置",
      prompt: "包包當時在座位下，鑰匙在裡面。選出兩句都正確的英文。",
      options: [
        ["was-were", "My bag was under my seat. My keys were inside it.", ""],
        ["were-was", "My bag were under my seat. My keys was inside it.", ""],
        ["was-was", "My bag was under my seat. My keys was inside it.", ""],
      ],
      accept: ["was-were"], model: "My bag was under my seat. My keys were inside it.",
      explanation: "`my bag` 是單數，用 `was`。`my keys` 是複數，用 `were`。", retry: "先看包包與鑰匙各是單數或複數，再選對應的動詞。",
    },
    {
      id: "grammar-past-called", title: "說你已經打過電話",
      prompt: "填入空格。`I ___ (call) the market yesterday.`",
      accept: [/^(?:called|i called the market yesterday)$/u], model: "called",
      explanation: "`call` 是規則動詞，過去式加 `-ed`，變成 `called`。", retry: "`yesterday` 表示已過去的時間，請把 `call` 改成過去式。",
    },
    {
      id: "grammar-past-left", title: "說明東西忘在哪裡",
      prompt: "選出「我昨天把雨傘忘在公車上」的英文。",
      options: [["leave", "I leave my umbrella on the bus yesterday.", ""], ["leaved", "I leaved my umbrella on the bus yesterday.", ""], ["left", "I left my umbrella on the bus yesterday.", ""]],
      accept: ["left"], model: "I left my umbrella on the bus yesterday.",
      explanation: "`leave` 的不規則過去式是 `left`。", retry: "這個動詞過去式有不同的拼法。找出 `leave` 的過去式。",
    },
  ],
  final: {
    id: "grammar-past-lost-bag", title: "填寫給失物招領櫃檯的留言", multiline: true,
    artifact: { type: "notice", title: "Bus Lost and Found", lines: ["Item: A blue bag", "Last seen: On the bus", "Noticed missing: This morning"] },
    prompt: "請寫下兩句英文。先說你把包包忘在公車上，再說你今天早上才發現它不見。用過去式描述已經發生的事。",
    accept: [new RegExp(
      String.raw`^(?:yesterday )?i (?:left|lost) my (?:blue )?bag on (?:the|a) bus(?: yesterday)? (?:and )?` +
      String.raw`(?:${noticedTheLoss} this morning|this morning ${noticedTheLoss}|i did not notice(?: (?:that )?it was missing)? until this morning)$`, "u",
    )],
    model: "I left my bag on the bus. I noticed it was missing this morning.",
    explanation: "`left` 說明東西留在哪裡，`noticed` 說明何時發現。這兩個動詞都用過去式。",
    retry: "檢查兩句是否分別說出公車和今天早上，並把主要動詞改成過去式。",
  },
};

const futurePlans = {
  id: "grammar-future-plans",
  number: 10,
  title: "用 be going to 和 will 說計畫",
  scene: "告訴朋友行程和新集合點",
  goal: "用 `be going to` 說明已有的計畫，並用 `will` 確認接下來要做的事。",
  minutes: 9,
  grammar: {
    context: "兩位朋友約好一起逛夜市。出門前，他們先說明交通方式，再確認集合點。",
    examples: [
      { speaker: "朋友", en: "I'm going to take the bus to the night market.", zh: "我打算搭公車去夜市。" },
      { speaker: "你", en: "Great. I'll meet you at the entrance.", zh: "好。我會在入口跟你會合。" },
    ],
    rule: "說已經打算做的事時，常用 `be going to`。在對話中答應或確認接下來要做的事，可以用 `will`。",
    caption: "說出原先的計畫和接下來的安排",
    patterns: [
      { label: "已有的打算", form: "`am`／`is`／`are` + `going to` + 原形動詞", example: "I'm going to take the bus.", zh: "我打算搭公車。" },
      { label: "說好接下來要做的事", form: "`will` + 原形動詞", example: "I'll meet you at the entrance.", zh: "我會在入口跟你會合。" },
      { label: "詢問已有的計畫", form: "`Are you going to` + 原形動詞？", example: "Are you going to take the MRT?", zh: "你打算搭捷運嗎？" },
    ],
    note: "`I'll` 是 `I will`，`we'll` 是 `we will`。這兩個句型都可以談未來，這課練習在兩種對話用途中選一句合適的說法。",
    comparisons: [
      { title: "going to 前面需要 be 動詞", lines: [["漏掉 be 動詞", "I going to take the MRT."], ["完整計畫", "I'm going to take the MRT."]],
        explanation: "主詞 `I` 後面要有 `am`，口語可說 `I'm`。" },
      { title: "will 後面直接接原形", lines: [["多加了 to", "I will to meet you at Exit 2."], ["完整安排", "I'll meet you at Exit 2."]],
        explanation: "`will` 後面直接接 `meet`，並用 `at Exit 2` 說明集合點。" },
    ],
  },
  practice: [
    {
      id: "grammar-future-already-planned", title: "說自己原先的交通計畫",
      prompt: "選出用 `be going to` 說「我打算搭公車」的句子。",
      options: [["no-be", "I going to take the bus.", ""], ["am-going", "I am going to take the bus.", ""], ["no-to", "I am going take the bus.", ""]],
      accept: ["am-going"], model: "I am going to take the bus.",
      explanation: "`I am going to` 後面接原形 `take`，用來說這個已有的打算。", retry: "找出同時有 `am`、`going to` 和 `take` 的句子。",
    },
    {
      id: "grammar-future-will-meet", title: "確認你會去集合點會合",
      prompt: "填入空格中的動詞。`I will ___ (meet) you at the entrance.`",
      accept: [/^(?:meet|i will meet you at the entrance)$/u], model: "meet",
      explanation: "`will` 後直接用原形 `meet`。", retry: "`will` 後面不需要加 `to`，請填入 `meet` 的原形。",
    },
    {
      id: "grammar-future-ask-plans", title: "問對方打算搭什麼車",
      prompt: "用 `Are you going to` 問朋友「你打算搭捷運嗎？」。",
      accept: [/^are you going to (?:(?:take|ride|use) (?:the )?(?:mrt|metro|subway)|(?:go|get there) by (?:mrt|metro|subway))$/u],
      model: "Are you going to take the MRT?", explanation: "問對方的計畫時，把 `are` 放在主詞 `you` 前面，再接 `going to`。",
      retry: "先寫 `Are you going to`，接上「搭捷運」的動作。",
    },
  ],
  final: {
    id: "grammar-future-new-exit", title: "回覆朋友並確認新的集合點", multiline: true,
    artifact: { type: "message", title: "Message from Sam", lines: ["Are you taking the MRT? Let's meet at Exit 2 instead of Exit 1."] },
    prompt: "回覆朋友。先用 `be going to` 說你原本就打算搭捷運，再用 `will` 確認會在二號出口和對方會合。可以分成兩句。",
    accept: [new RegExp(
      String.raw`^(?:(?:hi|hey|hello)(?: sam)? |(?:yes|sure) )?i am going to (?:(?:take|ride|use) (?:the )?(?:mrt|metro|subway)|(?:go|get there) by (?:mrt|metro|subway)) ` +
      String.raw`(?:and )?i will (?:meet you|see you|wait for you) at (?:the )?(?:exit (?:2|two)|(?:second|number (?:2|two)) exit)(?: instead| then)?$`, "u",
    )],
    model: "I'm going to take the MRT. I'll meet you at Exit 2.",
    explanation: "`I'm going to take the MRT` 說明原本的交通計畫。`I'll meet you at Exit 2` 確認新集合點。",
    retry: "先用 `I'm going to` 表達打算搭捷運，再用 `I'll` 確認新的出口號碼。",
  },
  relatedLesson: "invitations-reschedule",
};

export const grammarTimeAndPlace = [thereIsAre, presentContinuous, pastSimple, futurePlans];
