const presentSimple = {
  id: "grammar-present-simple",
  number: 2,
  title: "現在簡單式",
  scene: "聊每天怎麼通勤",
  goal: "用現在簡單式描述日常習慣，依主詞選擇動詞原形或第三人稱單數形式。",
  minutes: 9,
  grammar: {
    context: "開學第一週，兩位同學聊平常怎麼到學校。",
    examples: [
      { speaker: "小庭", en: "I take the MRT to school every day.", zh: "我每天搭捷運到學校。" },
      { speaker: "阿宇", en: "My brother takes the bus. I walk to school.", zh: "我哥哥搭公車。我走路到學校。" },
    ],
    rule: "要說平常或固定做的事，可以用現在簡單式。先看主詞，再決定動詞要不要變化。",
    caption: "日常習慣的動詞變化",
    headings: ["主詞", "動詞", "例句"],
    patterns: [
      { label: "`I`、`you`、`we`、`they`", form: "用動詞原形", example: "I take the MRT.", zh: "我搭捷運。" },
      { label: "`he`、`she`、`it` 或單數名詞", form: "一般加 `-s`", example: "My brother takes the bus.", zh: "我哥哥搭公車。" },
      { label: "第三人稱單數的拼字變化", form: "`go` → `goes`；`study` → `studies`", example: "She goes to school by train.", zh: "她搭火車去上學。" },
    ],
    note: "`every day` 是「每天」。前後文已經在聊習慣時，也可以直接說 `I walk to school.`。",
    comparisons: [
      { title: "換主詞時一起換動詞", lines: [["說自己", "I take the bus."], ["說她", "She takes the bus."]],
        explanation: "用 `she` 說一個人的習慣時，`take` 要加 `-s`。" },
      { title: "用對 go 的拼法", lines: [["複數主詞", "They go to school by train."], ["單數主詞", "He goes to school by train."]],
        explanation: "`they` 搭配 `go`，`he` 搭配 `goes`。" },
    ],
  },
  practice: [
    {
      id: "grammar-present-i-take", title: "說自己的通勤方式",
      prompt: "選出「我每天搭公車」的完整英文句子。",
      options: [["takes", "I takes the bus every day.", ""], ["take", "I take the bus every day.", ""], ["am-take", "I am take the bus every day.", ""]],
      accept: ["take"], model: "I take the bus every day.",
      explanation: "`I` 後面用原形 `take`，用 `every day` 說明這是日常習慣。",
      retry: "主詞是 `I`。看看哪一句用了 `take` 的原形。",
    },
    {
      id: "grammar-present-she-goes", title: "說同學怎麼上學",
      prompt: "填入空格。`She ___ (go) to school by train.`",
      accept: [/^(?:goes|she goes to school by train)$/u], model: "goes",
      explanation: "`she` 是第三人稱單數，`go` 在這裡變成 `goes`。",
      retry: "回去看表格中 `go` 的第三人稱單數拼法。",
    },
    {
      id: "grammar-present-studies", title: "描述家人的例行活動",
      prompt: "填入空格。`My sister ___ (study) English after work.`",
      accept: [/^(?:studies|my sister studies english after work)$/u], model: "studies",
      explanation: "`study` 的結尾是子音加 `y`。主詞是 `my sister` 時，把 `y` 改成 `ies`。",
      retry: "`my sister` 是單數主詞。想想 `study` 字尾的 `y` 要怎麼變。",
    },
  ],
  final: {
    id: "grammar-present-commute", title: "傳訊息告訴同學怎麼通勤", multiline: true,
    prompt: "用英文說你平常搭公車上學，姊姊平常搭捷運。可以分成兩句。",
    accept: [new RegExp(
      String.raw`^i (?:(?:usually|normally) )?(?:(?:take|ride) (?:the |a )?bus(?: to school)?|(?:go|get)(?: to school)? (?:by bus|on the bus))(?: every (?:school )?day)? ` +
      String.raw`(?:(?:and|but) )?(?:my (?:older )?sister|she) (?:(?:usually|normally) )?` +
      String.raw`(?:(?:takes|rides) (?:the )?(?:mrt|metro|subway)(?: to (?:school|work))?|(?:goes|gets)(?: to (?:school|work))? by (?:mrt|metro|subway))(?: every day)?$`, "u",
    )],
    model: "I take the bus to school. My sister takes the MRT.",
    explanation: "兩句都在說習慣。`I take` 用原形，`my sister takes` 的動詞有 `-s`。",
    retry: "確認兩種交通方式都寫到了。自己搭公車，姊姊搭捷運，並留意兩句的動詞字尾。",
  },
};

const doDoes = {
  id: "grammar-do-does",
  number: 3,
  title: "用 do／does 問問題和回答",
  scene: "確認店家週日營業",
  goal: "用 `do` 或 `does` 問店家的營業資訊，並讀懂肯定和否定短答。",
  minutes: 9,
  grammar: {
    context: "兩位朋友想借書，在約見面前先確認圖書館週日是否開放。",
    examples: [
      { speaker: "朋友", en: "Does the library open on Sundays?", zh: "圖書館週日會開嗎？" },
      { speaker: "你", en: "No, it doesn't. It opens on Saturdays.", zh: "不會。它星期六有開。" },
    ],
    rule: "一般動詞的現在式問句，把 `do` 或 `does` 放到主詞前面，主詞後的動詞用原形。",
    caption: "詢問營業資訊的問句與短答",
    patterns: [
      { label: "主詞是 `you` 或 `they`", form: "`Do` + 主詞 + 原形動詞", example: "Do you open on Saturdays?", zh: "你們週六有營業嗎？" },
      { label: "主詞是 `it` 或單數名詞", form: "`Does` + 主詞 + 原形動詞", example: "Does the library open at ten?", zh: "圖書館十點開嗎？" },
      { label: "用短句回答", form: "`Yes, it does.`／`No, it doesn't.`", example: "Yes, it does.", zh: "是，有開。" },
    ],
    note: "直接問店員時，可以用 `you`。和朋友談一家店時，可以用 `it` 或直接說店名。",
    comparisons: [
      { title: "問句裡的 open 用原形", lines: [["直述句", "The store opens at nine."], ["問句", "Does the store open at nine?"]],
        explanation: "`does` 已經反映單數主詞，後面的 `open` 回到原形。" },
      { title: "回覆時接回原問句的助動詞", lines: [["問句", "Do you open on Saturdays?"], ["店員的短答", "Yes, we do."]],
        explanation: "問句用了 `do`，店員代表店家回答時可以說 `we do`。" },
    ],
  },
  practice: [
    {
      id: "grammar-do-you-open", title: "直接問店員",
      prompt: "用 `you` 問店員「你們十點開門嗎？」。",
      accept: [/^do you open at (?:10(?::00)?|ten)(?: ?am| in the morning)?(?: please)?$/u],
      model: "Do you open at ten?", explanation: "`you` 的問句用 `do`，後面接原形 `open`。",
      retry: "把 `Do` 放在 `you` 前面，再用 `open at ten` 說開門時間。",
    },
    {
      id: "grammar-do-the-store", title: "把營業資訊改成問句",
      prompt: "選出「這家店九點開嗎？」的問句。",
      options: [["opens", "Does the store opens at nine?", ""], ["do", "Do the store open at nine?", ""], ["open", "Does the store open at nine?", ""]],
      accept: ["open"], model: "Does the store open at nine?",
      explanation: "`the store` 是單數，句首用 `does`，後面的 `open` 用原形。",
      retry: "一間店是單數主詞。想想用了 `does` 之後，`open` 是否還需要加 `-s`。",
    },
    {
      id: "grammar-do-short-answer", title: "用短答回覆朋友",
      prompt: "對 `Does the library open on Sundays?` 回答「沒有」。用 `No` 開頭寫出英文短答。",
      accept: [/^no (?:it|the library) does not(?: open(?: on sundays?)?)?$/u], model: "No, it doesn't.",
      explanation: "用 `it` 指圖書館。否定短答可寫成 `No, it doesn't.` 或 `No, it does not.`。",
      retry: "`No` 後面先寫 `it`，再加否定的 `doesn't`。",
    },
  ],
  final: {
    id: "grammar-do-sunday-shop", title: "問單車店週日有沒有開",
    artifact: { type: "notice", title: "Riverside Bike Shop", lines: ["Mon–Fri: 10 a.m.–7 p.m.", "Sat: 10 a.m.–6 p.m.", "Sunday hours: Ask our staff."] },
    prompt: "告示請你向店員確認週日營業狀況。用 `Do` 或 `Does` 開頭，問這家單車店週日會不會開。",
    accept: [/^(?:(?:hi|hello|excuse me) )?(?:do you|does (?:it|(?:the|this) (?:(?:bike|bicycle) )?(?:shop|store)|riverside bike shop)) (?:open|stay open) (?:(?:on |every )?sundays?)(?: please)?$/u],
    model: "Do you open on Sundays?", explanation: "直接問店員用 `Do you open…?`。開頭改成 `Does the bike shop…?` 時，後面同樣用 `open`。",
    retry: "用 `Do you` 或 `Does the bike shop` 開頭，接 `open` 和要確認的星期。",
  },
  relatedLesson: "numbers-hours",
};

const articlesPlurals = {
  id: "grammar-articles-plurals",
  number: 4,
  title: "a／an 和名詞單複數",
  scene: "在早餐店點餐",
  goal: "用 `a` 或 `an` 點一份餐點，用數字加複數名詞點多份餐點。",
  minutes: 9,
  grammar: {
    context: "去學校前，顧客在早餐店點一份煎蛋捲和兩個包子。",
    examples: [
      { speaker: "店員", en: "What would you like?", zh: "你想點什麼？" },
      { speaker: "顧客", en: "I'd like an omelet and two steamed buns, please.", zh: "我想要一份煎蛋捲和兩個包子，謝謝。" },
    ],
    rule: "一個可數的東西，前面可以加 `a` 或 `an`。看下一個字開頭的聲音。兩個以上時，餐點名稱要用複數。",
    caption: "點一份和點多份的說法",
    patterns: [
      { label: "下一個字以子音開頭", form: "`a` + 單數名詞", example: "a pork bun", zh: "一個肉包" },
      { label: "下一個字以母音開頭", form: "`an` + 單數名詞", example: "an egg sandwich", zh: "一份雞蛋三明治" },
      { label: "兩份以上", form: "數字 + 複數名詞", example: "two steamed buns", zh: "兩個包子" },
    ],
    note: "如果名詞前面有形容詞，就聽形容詞的第一個音。比如 `an egg sandwich`，加了 `hot` 就是 `a hot egg sandwich`。",
    comparisons: [
      { title: "先聽開頭的聲音", lines: [["子音開頭", "a bun"], ["母音開頭", "an omelet"]],
        explanation: "`bun` 以子音開頭，用 `a`。`omelet` 以母音開頭，用 `an`。" },
      { title: "一份變成兩份", lines: [["一份", "a rice ball"], ["兩份", "two rice balls"]],
        explanation: "用 `two` 表示兩份時，`rice ball` 的最後一個字改成複數 `balls`。" },
    ],
  },
  practice: [
    {
      id: "grammar-article-egg", title: "在品項前選 a 或 an",
      prompt: "選出「一份雞蛋三明治」的英文。",
      options: [["a", "a egg sandwich", ""], ["an", "an egg sandwich", ""], ["plural", "an egg sandwiches", ""]],
      accept: ["an"], model: "an egg sandwich",
      explanation: "`egg` 開頭是母音，所以用 `an`。一份三明治用單數 `sandwich`。",
      retry: "先聽 `egg` 的起始音，再想想一份三明治用單數還是複數。",
    },
    {
      id: "grammar-article-hot", title: "品項前面多一個形容詞",
      prompt: "填入 `a` 或 `an`。`I'd like ___ hot egg sandwich.`",
      accept: [/^(?:a|i would like a hot egg sandwich(?: please)?)$/u], model: "a",
      explanation: "緊接在冠詞後面的是 `hot`，開頭是子音，因此用 `a`。",
      retry: "請看空格後面的第一個字 `hot`。",
    },
    {
      id: "grammar-article-two-buns", title: "把份數改成兩份",
      prompt: "寫出「兩個肉包」的英文，用 `pork bun` 的複數。",
      accept: [/^(?:two|2) pork buns$/u], model: "two pork buns",
      explanation: "`two` 表示兩份，名詞用複數 `pork buns`。",
      retry: "寫出數量 `two`，並把最後的 `bun` 改成複數。",
    },
  ],
  final: {
    id: "grammar-article-breakfast-order", title: "看新菜單點早餐",
    artifact: {
      type: "menu", title: "Morning Corner · Breakfast Menu", itemHeading: "Food", sizes: ["Price"],
      rows: [["Egg sandwich", "$55"], ["Rice ball", "$45"], ["Pork bun", "$35"]],
    },
    prompt: "用英文點一份雞蛋三明治和兩個飯糰。請用 `a` 或 `an` 點一份，再用數字和複數名詞點兩份。",
    accept: [/^(?:(?:hi|hello) )?(?:please )?(?:(?:i would like|i will have|(?:can|could|may) i (?:please )?(?:have|get)) )?(?:an egg sandwich (?:and )?(?:two|2) rice balls|(?:two|2) rice balls (?:and )?an egg sandwich)(?: please| thanks| thank you)?$/u],
    model: "I'd like an egg sandwich and two rice balls, please.",
    explanation: "`egg` 的第一個音是母音，因此用 `an egg sandwich`。兩個飯糰用 `two rice balls`。",
    retry: "檢查單份品項開頭的聲音，再確認兩個飯糰的 `ball` 已經變成複數。",
  },
  relatedLesson: "cafe-order",
};

const modalRequests = {
  id: "grammar-can-could",
  number: 5,
  title: "用 can／could 提出請求",
  scene: "在服飾店請店員幫忙",
  goal: "用 `Can I`、`Could I` 請求允許，或用 `Could you` 請對方幫忙。",
  minutes: 8,
  grammar: {
    context: "顧客看到一件喜歡的毛衣，想試穿，也想知道有沒有其他尺寸。",
    examples: [
      { speaker: "顧客", en: "Could I try this sweater on?", zh: "請問我可以試穿這件毛衣嗎？" },
      { speaker: "店員", en: "Sure. The fitting rooms are over there.", zh: "當然。試衣間在那邊。" },
    ],
    rule: "要請求允許時，把 `Can` 或 `Could` 放在 `I` 前面，再接動詞原形。要請對方做事時，把主詞換成 `you`。",
    caption: "誰要做這件事",
    patterns: [
      { label: "問自己可不可以做", form: "`Can I` + 原形動詞", example: "Can I try this on?", zh: "我可以試穿這件嗎？" },
      { label: "以比較客氣的方式請求允許", form: "`Could I` + 原形動詞", example: "Could I try this sweater on?", zh: "請問我可以試穿這件毛衣嗎？" },
      { label: "請對方幫忙", form: "`Could you` + 原形動詞", example: "Could you show me a larger size?", zh: "可以拿大一點的尺寸給我看嗎？" },
    ],
    note: "`Can I…?` 在日常對話也自然有禮貌。想讓語氣更委婉時，可以用 `Could I…?`。",
    comparisons: [
      { title: "情態助動詞後接原形", lines: [["多加了 to", "Could I to try this on?"], ["完整請求", "Could I try this on?"]],
        explanation: "`Could I` 後面直接接原形 `try`。" },
      { title: "用 I 或 you 找出誰要做", lines: [["自己試穿", "Can I try it on?"], ["請對方幫忙", "Can you help me?"]],
        explanation: "問自己做事時用 `I`，請對方做事時用 `you`。" },
    ],
  },
  practice: [
    {
      id: "grammar-can-permission", title: "請求允許試穿",
      prompt: "選出「請問我可以試穿這件嗎？」的句子。",
      options: [["you", "Could you try this on?", ""], ["may-to", "Could I to try this on?", ""], ["could-i", "Could I try this on?", ""]],
      accept: ["could-i"], model: "Could I try this on?",
      explanation: "你想自己試穿，用 `Could I`，並直接接原形 `try`。",
      retry: "是你要試穿，所以主詞用 `I`。`Could I` 後面直接接 `try`。",
    },
    {
      id: "grammar-can-base-verb", title: "在 can 後面選動詞形式",
      prompt: "填入空格。`Can I ___ (try) this on?`",
      accept: [/^(?:try|can i try this on(?: please)?)$/u], model: "try",
      explanation: "`can` 引導的問句，主詞後面用原形 `try`。",
      retry: "請用 `try` 的原形填空。",
    },
    {
      id: "grammar-can-different-size", title: "請店員拿另一個尺寸",
      prompt: "用 `Could you` 開頭，請店員拿另一個尺寸給你。",
      accept: [/^could you (?:please )?(?:get|bring|show|find) (?:me )?(?:another|a different) size(?: for me| to me)?(?: please)?$/u],
      model: "Could you get me another size?", explanation: "想請店員做事，用 `Could you`，後面接原形 `get` 加上你需要的尺寸。",
      retry: "用 `Could you` 請對方幫忙，並用 `another size` 或 `a different size` 表達另一個尺寸。",
    },
  ],
  final: {
    id: "grammar-can-jacket", title: "向另一家店的店員請求試穿",
    artifact: { type: "tag", title: "Denim Jacket", lines: ["Sizes: S · M · L", "Fitting rooms →"] },
    prompt: "你拿著一件牛仔外套，想自己試穿。用 `Can I` 或 `Could I` 問店員能不能試穿這件。",
    accept: [/^(?:excuse me )?(?:can|could) i (?:please )?try (?:(?:this(?: (?:denim )?jacket)?|it|this one) on|on (?:this(?: (?:denim )?jacket)?|this one))(?: please| thank you)?$/u],
    model: "Could I try this jacket on?", explanation: "`Could I` 是客氣地問可不可以自己做。`try this jacket on` 表示試穿這件外套。",
    retry: "先用 `Can I` 或 `Could I` 問可不可以，再用 `try … on` 說你要試穿哪一件。",
  },
  relatedLesson: "shopping-sizes",
};

const three = String.raw`(?:3(?::00)?|three)`;
const threeInTheAfternoon = String.raw`${three}(?: ?pm| in the afternoon)`;

const timePrepositions = {
  id: "grammar-time-prepositions",
  number: 6,
  title: "時間介系詞 at／on／in",
  scene: "傳訊息確認集合時間",
  goal: "用 `at`、`on`、`in` 搭配合適的時間，寫出清楚的集合訊息。",
  minutes: 9,
  grammar: {
    context: "兩位朋友在安排週末的桌遊聚會。先確認星期，再把時段和鐘點說清楚。",
    examples: [
      { speaker: "朋友", en: "Are you free on Sunday afternoon?", zh: "你星期日下午有空嗎？" },
      { speaker: "你", en: "Yes. Let's meet at two.", zh: "有。那我們兩點見吧。" },
    ],
    rule: "鐘點通常用 `at`，星期或日期用 `on`，月份或一天內的一般時段常用 `in`。",
    caption: "不同時間搭配的介系詞",
    patterns: [
      { label: "鐘點", form: "`at`", example: "The store opens at nine.", zh: "店家九點開門。" },
      { label: "星期或日期", form: "`on`", example: "Let's meet on Sunday afternoon.", zh: "我們星期日下午見吧。" },
      { label: "月份或一般時段", form: "`in`", example: "I walk to school in the morning.", zh: "我早上走路去上學。" },
    ],
    note: "只有「下午」時，用 `in the afternoon`。說到「星期六下午」時，把它當成某一天的時段，用 `on Saturday afternoon`。",
    comparisons: [
      { title: "先看說的是星期還是鐘點", lines: [["星期", "on Saturday"], ["鐘點", "at three"]],
        explanation: "兩種資訊可以放在同一句，例如 `at three on Saturday`。" },
      { title: "加上星期，介系詞跟著變", lines: [["只有時段", "in the afternoon"], ["有指定星期", "on Saturday afternoon"]],
        explanation: "指定某一天的下午時，用 `on` 搭配整組時間。" },
    ],
  },
  practice: [
    {
      id: "grammar-time-clock", title: "告訴朋友確切的鐘點",
      prompt: "填入空格。`The store opens ___ nine.`",
      accept: [/^(?:at|the store opens at nine)$/u], model: "at",
      explanation: "`nine` 在這裡是九點，鐘點前面用 `at`。", retry: "先判斷 `nine` 表示的是鐘點、星期還是時段。",
    },
    {
      id: "grammar-time-sunday", title: "說出指定星期的時段",
      prompt: "選出「星期日下午」的英文。",
      options: [["in", "in Sunday afternoon", ""], ["at", "at Sunday afternoon", ""], ["on", "on Sunday afternoon", ""]],
      accept: ["on"], model: "on Sunday afternoon",
      explanation: "有指定 `Sunday`，整個 `Sunday afternoon` 用 `on`。", retry: "這個片語有指定星期，所以要依星期來選介系詞。",
    },
    {
      id: "grammar-time-august", title: "說出社團活動的月份",
      prompt: "填入空格。`The summer camp is ___ August.`",
      accept: [/^(?:in|the summer camp is in august)$/u], model: "in",
      explanation: "`August` 是月份，月份前面用 `in`。", retry: "空格後面是八月，請選月份用的介系詞。",
    },
  ],
  final: {
    id: "grammar-time-saturday-meetup", title: "發一則確認集合時間的訊息",
    artifact: { type: "card", title: "Weekend Calendar", lines: ["Saturday · 3:00 p.m. · Club meetup", "Sunday · 10:00 a.m. · Family breakfast"] },
    prompt: "用英文邀朋友週六下午三點見面。請用 `at` 標明鐘點，用 `on` 標明星期，也要交代是下午。",
    accept: [new RegExp(
      String.raw`^(?:(?:hi|hey|hello) )?(?:let us meet|(?:can|could|shall) we meet|we can meet|how about (?:we meet|meeting)|see you) ` +
      String.raw`(?:at ${threeInTheAfternoon} on saturday|on saturday at ${threeInTheAfternoon}|at ${three} on saturday afternoon|on saturday afternoon at ${three})(?: then| instead)?$`, "u",
    )],
    model: "Let's meet at 3 p.m. on Saturday.",
    explanation: "`at 3 p.m.` 標明鐘點，`on Saturday` 標明星期。這兩段時間資訊可以互換順序。",
    retry: "在鐘點前加 `at`，在 `Saturday` 前加 `on`。用 `p.m.` 或 `afternoon` 說清楚是下午。",
  },
  relatedLesson: "invitations-reschedule",
};

export const grammarBasics = [presentSimple, doDoes, articlesPlurals, modalRequests, timePrepositions];
