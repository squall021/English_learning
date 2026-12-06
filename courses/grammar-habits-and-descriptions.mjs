const frequency = {
  id: "grammar-adverbs-of-frequency",
  number: 26,
  title: "頻率副詞：用 usually／often／never 說習慣",
  scene: "和新同事聊通勤習慣",
  goal: "用頻率副詞說明多常做一件事，並把副詞放在一般動詞或 `be` 動詞旁的適當位置。",
  minutes: 8,
  grammar: {
    context: "同事問你平常怎麼來上班，也想知道你會不會提早到。",
    examples: [
      { speaker: "你", en: "I usually take the bus to work.", zh: "我通常搭公車上班。" },
      { speaker: "你", en: "I'm often early for work.", zh: "我常提早到公司。" },
    ],
    rule: "第 2 課用現在簡單式說日常習慣。加入 `usually`（通常）、`often`（常常）或 `never`（從不），就能補充頻率。這些副詞常放在一般動詞前，或放在 `am`、`is`、`are` 後。",
    caption: "找出頻率副詞的常見位置",
    patterns: [
      { label: "一般動詞", form: "主詞 + 頻率副詞 + 一般動詞", example: "I usually take the bus.", zh: "我通常搭公車。" },
      { label: "`be` 動詞", form: "主詞 + `be` + 頻率副詞", example: "I'm often early.", zh: "我常提早到。" },
      { label: "從不做某事", form: "主詞 + `never` + 一般動詞", example: "She never drives to work.", zh: "她從不開車上班。" },
    ],
    note: "`never` 本身已有否定意思。用 `I never drive.` 就能表示「我從不開車」。",
    comparisons: [
      { title: "同一個副詞放在不同位置", lines: [["一般動詞前", "Leo usually walks to work."], ["be 動詞後", "Leo is usually on time."]],
        explanation: "`usually` 放在一般動詞 `walks` 前，在 `is` 這類 `be` 動詞後。" },
      { title: "通常會做和從來不做", lines: [["通常", "I usually pack lunch."], ["從不", "I never pack lunch."]],
        explanation: "保留 `pack lunch` 這個動作，換頻率副詞就能改變它發生的頻率。" },
    ],
  },
  practice: [
    {
      id: "grammar-frequency-before-main", title: "說你通常怎麼通勤",
      prompt: "把 `usually` 放在一般動詞前，改寫成完整句。`I take the bus to work.`",
      accept: [/^i usually take the bus to work$/u], model: "I usually take the bus to work.",
      explanation: "把 `usually` 放在一般動詞 `take` 前。", retry: "找出 `take`，把 `usually` 插在它前面。",
    },
    {
      id: "grammar-frequency-after-be", title: "說米雅常提早到",
      prompt: "要說「米雅常提早到」，哪一句把 `often` 放在 `be` 動詞後？",
      options: [["after-be", "Mia is often early.", ""], ["missing-be", "Mia often early.", ""], ["after-subject", "Mia often is early.", ""]],
      accept: ["after-be"], model: "Mia is often early.",
      explanation: "搭配 `be` 動詞時，`often` 的常見位置在 `is` 後。", retry: "這題要找 `often` 放在 `is` 後面的句子。",
    },
    {
      id: "grammar-frequency-never-drives", title: "說她從不開車上班",
      prompt: "填入表示「從不」的英文單字。`She ___ drives to work.`",
      accept: [/^(?:never|she never drives to work)$/u], model: "never",
      explanation: "`never` 表示從未發生，這裡放在 `drives` 前。", retry: "要說發生頻率是零，請用 `never`。",
    },
  ],
  final: {
    id: "grammar-frequency-weekend-profile", title: "介紹自己的週末習慣", multiline: true,
    artifact: { type: "card", title: "My Weekend", lines: ["Saturday: usually go to the market", "Sunday morning: often at home"] },
    prompt: "用兩句英文介紹週末習慣。第一句用 `usually` 和 `go to the market` 說週六通常去市場。第二句用 `often` 和 `at home` 說週日早上常在家。",
    accept: [/^(?:on saturdays? i usually go to the market|i usually go to the market on saturdays?) (?:and )?(?:on sunday mornings? i am often at home|i am often at home on sunday mornings?)$/u],
    model: "I usually go to the market on Saturdays. I'm often at home on Sunday mornings.",
    explanation: "第一句把 `usually` 放在 `go` 前。第二句把 `often` 放在 `am` 後。", retry: "第一句看 `go` 的位置，第二句看 `am` 的位置，並確認週六和週日早上的時間都寫到了。",
  },
};

const pastHabits = {
  id: "grammar-used-to",
  number: 27,
  title: "used to：說以前的習慣和現在的改變",
  scene: "聊搬家後的通勤變化",
  goal: "用 `used to` 說以前常做的事，再用現在簡單式交代現在的習慣。",
  minutes: 8,
  grammar: {
    context: "你搬到學校附近後，通勤方式變了。老同學問你現在怎麼到學校。",
    examples: [
      { speaker: "你", en: "I used to take the bus to school.", zh: "我以前常搭公車上學。" },
      { speaker: "你", en: "Now I usually walk to school.", zh: "現在我通常走路上學。" },
    ],
    rule: "談以前的習慣，可以用 `used to` 加動詞原形。聽者通常會理解這個習慣現在已經改變。要補充現在的情況，可以用 `now` 加現在簡單式。",
    caption: "一句交代以前，一句交代現在",
    patterns: [
      { label: "以前常做", form: "主詞 + `used to` + 動詞原形", example: "I used to take the bus.", zh: "我以前常搭公車。" },
      { label: "現在的習慣", form: "`Now` + 主詞 + 現在簡單式", example: "Now I usually walk to school.", zh: "現在我通常走路上學。" },
      { label: "以前的居住狀況", form: "主詞 + `used to live` + 地點", example: "We used to live near the station.", zh: "我們以前住在車站附近。" },
    ],
    note: "`used to` 後面接動詞原形，例如 `used to take` 和 `used to live`。主詞改成 `she`，後面仍用 `take` 或 `live`。",
    comparisons: [
      { title: "以前的習慣和某一次的事件", lines: [["以前的習慣", "I used to take the bus to school."], ["昨天那一次", "I took the bus to school yesterday."]],
        explanation: "`used to take` 說過去一段時間的習慣。`took … yesterday` 交代昨天發生的事。" },
      { title: "用 now 轉到現在", lines: [["以前", "Mia used to work downtown."], ["現在", "Now she works from home."]],
        explanation: "說現在時改用 `works`，也讓讀者知道工作地點變了。" },
    ],
  },
  practice: [
    {
      id: "grammar-used-to-base-form", title: "說說以前的搭車習慣",
      prompt: "填入 `take` 的適當形式。`I used to ___ the bus to school.`",
      accept: [/^(?:take|i used to take the bus to school)$/u], model: "take",
      explanation: "`used to` 後接原形 `take`。", retry: "過去的意思已由 `used to` 表達，空格請填動詞原形。",
    },
    {
      id: "grammar-used-to-old-home", title: "說米雅以前住在車站附近",
      prompt: "米雅現在已經搬家。選出使用 `used to` 說明她以前住哪裡的句子。",
      options: [["live-now", "Mia lives near the station.", ""], ["used-to-live", "Mia used to live near the station.", ""], ["used-to-lived", "Mia used to lived near the station.", ""]],
      accept: ["used-to-live"], model: "Mia used to live near the station.",
      explanation: "`used to live` 交代過去的居住狀況，`live` 保持原形。", retry: "找出有 `used to` 且後面接原形 `live` 的選項。",
    },
    {
      id: "grammar-used-to-current-habit", title: "補上她現在的上學方式",
      prompt: "用 `walk` 的現在簡單式填空。`Now she usually ___ to school.`",
      accept: [/^(?:walks|now she usually walks to school)$/u], model: "walks",
      explanation: "現在的習慣用現在簡單式。主詞 `she` 搭配 `walks`。", retry: "`usually` 不會改變主詞。留意 `she` 要搭配的動詞字尾。",
    },
  ],
  final: {
    id: "grammar-used-to-coffee-habit", title: "說明你改變了喝咖啡的習慣", multiline: true,
    artifact: { type: "card", title: "My Coffee Routine", lines: ["Before: buy coffee every morning", "Now: make coffee at home"] },
    prompt: "先用 `used to` 說你以前每天早上買咖啡，再用現在簡單式說你現在在家煮咖啡。請使用提示卡上的 `buy coffee` 和 `make coffee`。",
    accept: [/^(?:i used to buy coffee every morning|every morning i used to buy coffee) (?:but )?(?:now i (?:usually )?make coffee at home|i (?:usually )?make coffee at home now)$/u],
    model: "I used to buy coffee every morning. Now I make coffee at home.",
    explanation: "`used to buy` 交代以前的習慣，`Now I make` 交代現在的做法。", retry: "先寫以前每天早上買咖啡，再把時間轉到現在，寫你會在家煮咖啡。",
  },
};

const quantities = {
  id: "grammar-too-many-too-much-enough",
  number: 28,
  title: "too many／too much／enough：說數量是否合適",
  scene: "檢查聚會用品和飲料",
  goal: "依名詞是否可數，說明東西太多、夠用或不足。",
  minutes: 9,
  grammar: {
    context: "聚會快開始了。你和朋友清點紙杯和果汁，看看還需要買什麼。",
    examples: [
      { speaker: "朋友", en: "We have too many cups.", zh: "我們的杯子太多了。" },
      { speaker: "你", en: "But we don't have enough juice.", zh: "可是我們的果汁不夠。" },
    ],
    rule: "第 12、13 課練過可數與不可數名詞。說東西太多時，用 `too many` 加複數可數名詞，或用 `too much` 加不可數名詞。說夠不夠用時，兩類名詞前都可以放 `enough`。",
    caption: "依名詞和需要的數量選用說法",
    patterns: [
      { label: "個數太多", form: "`too many` + 複數可數名詞", example: "We have too many cups.", zh: "我們的杯子太多了。" },
      { label: "用量太多", form: "`too much` + 不可數名詞", example: "We have too much ice.", zh: "我們的冰塊太多了。" },
      { label: "夠用", form: "`enough` + 複數可數名詞或不可數名詞", example: "We have enough chairs and enough water.", zh: "我們的椅子和水都夠用。" },
    ],
    note: "`enough` 表示達到所需的量。用 `don't have enough` 就能說「我們擁有的量不夠」。",
    comparisons: [
      { title: "整批的水和一瓶一瓶的水", lines: [["看用量", "We have too much water."], ["數瓶數", "We have too many bottles of water."]],
        explanation: "直接談 `water` 的用量時選 `too much`。數瓶子時，按可數的 `bottles` 選 `too many`。" },
      { title: "用同一個句型說夠用和不夠用", lines: [["夠用", "We have enough water."], ["不夠用", "We don't have enough water."]],
        explanation: "兩句都用 `enough water`，第二句用 `don't have` 表示不足。" },
    ],
  },
  practice: [
    {
      id: "grammar-enough-too-many-cups", title: "指出杯子太多了",
      prompt: "填入 `too many` 或 `too much`。`We have ___ cups.`",
      accept: [/^(?:too many|we have too many cups)$/u], model: "too many",
      explanation: "杯子能一個一個數，`cups` 是複數，用 `too many`。", retry: "看 `cups` 是數個數還是看整批用量。",
    },
    {
      id: "grammar-enough-too-much-ice", title: "指出冰塊的用量太多",
      prompt: "這裡把冰塊當成整批用量。選出「我們的冰塊太多了」的說法。",
      options: [["too-many", "We have too many ice.", ""], ["enough", "We have enough ice.", ""], ["too-much", "We have too much ice.", ""]],
      accept: ["too-much"], model: "We have too much ice.",
      explanation: "在這裡 `ice` 是不可數名詞，說用量過多時用 `too much`。", retry: "先排除只說「夠用」的句子，再看哪個量詞可搭配不可數名詞。",
    },
    {
      id: "grammar-enough-not-enough-juice", title: "告訴朋友果汁不夠",
      prompt: "用 `we`、`have` 和 `enough` 寫出「我們的果汁不夠」，可以用縮寫或全寫。",
      accept: [/^we do not have enough (?:fruit )?juice$/u], model: "We don't have enough juice.",
      explanation: "`don't have enough juice` 表示現有的果汁不足。", retry: "把 `don't have` 放在 `enough juice` 前。",
    },
  ],
  final: {
    id: "grammar-enough-picnic-check", title: "替野餐回報用品與飲水數量", multiline: true,
    artifact: { type: "card", title: "Picnic Supply Check", lines: ["Plates: 15 (need 8)", "Drinking water: less than we need"] },
    prompt: "請用英文回報兩項結果。先說盤子太多，再說飲用水不夠。用 `too many` 和 `enough`。",
    accept: [/^we have too many (?:paper )?plates (?:but )?we do not have enough (?:drinking )?water$/u],
    model: "We have too many plates. We don't have enough drinking water.",
    explanation: "盤子可以數，所以用 `too many plates`。水的用量不足，所以用 `don't have enough …`。", retry: "第一句看盤子是否可數，第二句用否定說水不夠。",
  },
  relatedLesson: "supermarket-shopping",
};

const relativeClauses = {
  id: "grammar-relative-clauses",
  number: 29,
  title: "關係子句入門：用 who／which／that 描述人或物",
  scene: "用外觀和位置描述遺失的東西",
  goal: "用 `who`、`which` 或 `that` 加上一個動作或特徵，說清楚在講哪個人或哪件東西。",
  minutes: 9,
  grammar: {
    context: "服務台有好幾個包包。你說明自己找的是哪一個，並提到誰見過它。",
    examples: [
      { speaker: "你", en: "I'm looking for the bag that has a red strap.", zh: "我在找那個有紅色背帶的包包。" },
      { speaker: "你", en: "The woman who works at the cafe saw it.", zh: "在咖啡店工作的那位女士看見了它。" },
    ],
    rule: "把說明放在名詞後面，可以讓人知道你指的是哪一個。描述人時用 `who` 或 `that`，描述物品時用 `which` 或 `that`。這課練習讓這個字當子句的主詞，後面直接接動詞。",
    caption: "在名詞後面加上辨認線索",
    patterns: [
      { label: "辨認某個人", form: "表示人的名詞 + `who` 或 `that` + 動詞", example: "The woman who works at the cafe saw it.", zh: "在咖啡店工作的那位女士看見了它。" },
      { label: "辨認一件物品", form: "表示物的名詞 + `which` 或 `that` + 動詞", example: "This is the bag that has a red strap.", zh: "這就是那個有紅色背帶的包包。" },
      { label: "辨認好幾件物品", form: "複數名詞 + `which` 或 `that` + 複數主詞對應的動詞形式", example: "These are the keys that open the back door.", zh: "這些就是能打開後門的鑰匙。" },
    ],
    note: "這些例句裡，`who`、`which` 或 `that` 已經是子句的主詞，後面直接寫 `works` 或 `has`，即可補上辨認線索。",
    comparisons: [
      { title: "同樣是辨認線索，前面的名詞不同", lines: [["辨認人", "the person who found the bag"], ["辨認物品", "the bag which has a red strap"]],
        explanation: "`who found the bag` 描述 `person`，`which has a red strap` 描述 `bag`。在這兩個例子裡也可以用 `that`。" },
      { title: "子句的動詞跟著前面的名詞變化", lines: [["一把鑰匙", "the key that opens the back door"], ["幾把鑰匙", "the keys that open the back door"]],
        explanation: "`that` 指回前面的名詞。一把用 `opens`，幾把用 `open`。" },
    ],
  },
  practice: [
    {
      id: "grammar-relative-person-who", title: "指出是哪位女士發現了包包",
      prompt: "填入 `who`、`which` 或 `that` 中可以指人的一個字。`The woman ___ found the bag is here.`",
      accept: [/^(?:who|that|the woman (?:who|that) found the bag is here)$/u], model: "who",
      explanation: "`the woman` 是人。`who` 或 `that` 都能引出說明她做了什麼的子句。", retry: "想想哪些字能接在人的名詞後面，補上她找到包包的線索。",
    },
    {
      id: "grammar-relative-item-that-has", title: "辨認有紅背帶的包包",
      prompt: "哪一句能完整表達「這就是那個有紅色背帶的包包」？",
      options: [["who-has", "This is the bag who has a red strap.", ""], ["that-has", "This is the bag that has a red strap.", ""], ["that-it-has", "This is the bag that it has a red strap.", ""]],
      accept: ["that-has"], model: "This is the bag that has a red strap.",
      explanation: "`that` 指回 `the bag`，在子句裡直接搭配 `has`。", retry: "包包是物品，請找 `that` 後面直接接動詞的選項。",
    },
    {
      id: "grammar-relative-plural-verb", title: "指出哪些鑰匙能開後門",
      prompt: "填入 `open` 的適當形式。`These are the keys that ___ the back door.`",
      accept: [/^(?:open|these are the keys that open the back door)$/u], model: "open",
      explanation: "`that` 指的是複數的 `keys`，動詞用 `open`。", retry: "看 `that` 前面的名詞是單數還是複數，再選適當的字尾。",
    },
  ],
  final: {
    id: "grammar-relative-lost-bottle", title: "向服務台描述你要找的水壺",
    artifact: { type: "card", title: "Lost Item", lines: ["Item: water bottle", "Feature: a blue lid"] },
    prompt: "用一句英文說「我在找那個有藍色蓋子的水壺」。用 `look for`，並以 `that` 或 `which` 加 `has` 說明水壺的特徵。",
    accept: [/^i am looking for (?:the|a|my) water bottle (?:that|which) has a blue (?:lid|cap)$/u],
    model: "I'm looking for the water bottle that has a blue lid.",
    explanation: "`that has a blue lid` 補在 `water bottle` 後，讓服務台知道你指的是哪一個。", retry: "先說你在找水壺，再用 `that has` 或 `which has` 補上藍色蓋子的特徵。",
  },
  relatedLesson: "lost-and-found",
};

const pastPassive = {
  id: "grammar-past-passive",
  number: 30,
  title: "過去式被動語態：用 was／were 說明發生了什麼",
  scene: "向朋友轉述通知和寄件進度",
  goal: "用 `was` 或 `were` 加上過去分詞，從通知、票券或包裹的角度回報發生的事。",
  minutes: 9,
  grammar: {
    context: "社團夥伴在等活動用品。你查了寄件紀錄，告訴他包裹和票券分別在哪一天寄出。",
    examples: [
      { speaker: "你", en: "The package was sent yesterday.", zh: "包裹昨天寄出了。" },
      { speaker: "你", en: "The tickets were mailed on Monday.", zh: "票券在週一寄出了。" },
    ],
    rule: "談過去發生的事時，如果重點是某樣東西或某個人經歷了什麼，可以用過去式被動語態。這課的單數名詞主詞用 `was`，複數名詞主詞用 `were`，再接過去分詞。",
    caption: "從受到動作的人或東西說起",
    patterns: [
      { label: "單數名詞", form: "單數名詞主詞 + `was` + 過去分詞", example: "The package was sent yesterday.", zh: "包裹昨天寄出了。" },
      { label: "複數名詞", form: "複數名詞主詞 + `were` + 過去分詞", example: "The tickets were mailed on Monday.", zh: "票券在週一寄出了。" },
      { label: "補充誰做的", form: "被動句 + `by` + 執行者", example: "The notice was posted by the staff.", zh: "通知是工作人員張貼的。" },
    ],
    note: "如果不知道是誰做的，或對話只關心結果，可以省略 `by` 和執行者。`send` 的過去分詞是 `sent`，`write` 的過去分詞是 `written`。",
    comparisons: [
      { title: "同一件事可以從不同對象說起", lines: [["從寄件人說起", "Mia sent the package yesterday."], ["從包裹說起", "The package was sent yesterday."]],
        explanation: "兩句都可以描述昨天寄件的事。第二句把包裹放在句首，用 `was sent` 表達它被寄出。" },
      { title: "過去式和過去分詞可能長得不同", lines: [["過去式", "The staff wrote the notice."], ["過去分詞", "The notice was written by the staff."]],
        explanation: "`wrote` 是 `write` 的過去式。被動句中的 `was` 後面接過去分詞 `written`。" },
    ],
  },
  practice: [
    {
      id: "grammar-passive-singular-was", title: "說包裹昨天寄出了",
      prompt: "填入 `was` 或 `were`。`The package ___ sent yesterday.`",
      accept: [/^(?:was|the package was sent yesterday)$/u], model: "was",
      explanation: "`the package` 指一個包裹，用 `was sent`。", retry: "先數主詞有幾個包裹，再決定 `was` 或 `were`。",
    },
    {
      id: "grammar-passive-written", title: "用被動句說明誰寫了通知",
      prompt: "選出使用過去式被動語態，表示「這張通知是工作人員寫的」的句子。",
      options: [["past-form", "The notice was wrote by the staff.", ""], ["participle", "The notice was written by the staff.", ""], ["active", "The staff wrote the notice.", ""]],
      accept: ["participle"], model: "The notice was written by the staff.",
      explanation: "把 `the notice` 放在句首，配上 `was written`。`by the staff` 說明寫通知的人。", retry: "從通知說起，用 `was` 加上 `write` 的過去分詞。",
    },
    {
      id: "grammar-passive-plural-were", title: "說明票券是週一寄出的",
      prompt: "填入 `was` 或 `were`。`The tickets ___ mailed on Monday.`",
      accept: [/^(?:were|the tickets were mailed (?:on )?monday)$/u], model: "were",
      explanation: "`the tickets` 是複數，搭配 `were mailed`。", retry: "看 `tickets` 的字尾，再選這個主詞用的 `be` 動詞。",
    },
  ],
  final: {
    id: "grammar-passive-poster-and-photos", title: "向社團夥伴回報海報和照片的進度", multiline: true,
    artifact: { type: "card", title: "Club Update", lines: ["Poster: print (yesterday)", "Photos: upload (this morning)"] },
    prompt: "用過去式被動語態回報兩項進度。先寫海報昨天印好了，再寫照片今天早上上傳了。請使用 `print` 和 `upload`。",
    accept: [/^(?:the poster was printed yesterday|yesterday the poster was printed) (?:and )?(?:(?:the|our) photos were uploaded this morning|this morning (?:the|our) photos were uploaded)$/u],
    model: "The poster was printed yesterday. The photos were uploaded this morning.",
    explanation: "單數海報用 `was printed`，複數照片用 `were uploaded`。時間說明兩件事各在什麼時候完成。", retry: "先看海報和照片各是單數還是複數，再把 `print`、`upload` 改成過去分詞。",
  },
  relatedLesson: "post-office-package",
};

export const grammarHabitsAndDescriptions = [frequency, pastHabits, quantities, relativeClauses, pastPassive];
