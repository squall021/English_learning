const whQuestions = {
  id: "grammar-wh-questions",
  number: 11,
  title: "疑問詞問句",
  scene: "在車站問時間和月台",
  goal: "用 `where`、`what time` 或 `which` 問到位置、鐘點與選項。",
  minutes: 9,
  grammar: {
    context: "兩位朋友在車站，先去售票處，再向站務人員確認發車時間。",
    examples: [
      { speaker: "旅客", en: "Excuse me, where is the ticket counter?", zh: "不好意思，售票櫃檯在哪裡？" },
      { speaker: "旅客", en: "What time does the train leave?", zh: "這班火車幾點發車？" },
      { speaker: "站務人員", en: "It leaves at ten. Go to Platform 2.", zh: "十點發車，請到二號月台。" },
    ],
    rule: "先想你要知道什麼，再把對應的疑問詞放在問句開頭。問句仍沿用第 1 課的 `be` 動詞或第 3 課的 `do／does` 順序。",
    caption: "依想問的資訊選疑問詞",
    patterns: [
      { label: "位置", form: "`Where` + `is` + 主詞", example: "Where is the ticket counter?", zh: "售票櫃檯在哪裡？" },
      { label: "幾點", form: "`What time` + `does` + 主詞 + 原形動詞", example: "What time does the train leave?", zh: "這班火車幾點發車？" },
      { label: "哪一個月台", form: "`Which platform` + `is` + 主詞 + `on`", example: "Which platform is the train on?", zh: "這班火車在哪個月台？" },
    ],
    note: "這課的 `which` 後面可以加要選的東西，例如 `which platform` 是在問「哪一個月台」。",
    comparisons: [
      { title: "從確認資訊到問出資訊", lines: [["確認是十點嗎", "Does the train leave at ten?"], ["問到底是幾點", "What time does the train leave?"]],
        explanation: "需要對方告訴你幾點時，使用 `What time`，句尾的時間留給對方回答。" },
      { title: "問位置或問哪個選項", lines: [["找售票處的位置", "Where is the ticket counter?"], ["確認是哪個月台", "Which platform is it on?"]],
        explanation: "`Where` 問位置，`Which platform` 請對方指明是哪個月台。" },
    ],
  },
  practice: [
    {
      id: "grammar-wh-ticket-counter", title: "問售票處在哪裡",
      prompt: "用 `Where` 開頭，問售票櫃檯在哪裡。",
      accept: [/^(?:excuse me )?where is the (?:ticket counter|ticket office)$/u], model: "Where is the ticket counter?",
      explanation: "地點問句用 `Where is`，接著說你在找 `the ticket counter`。", retry: "目標是問位置。用 `Where is` 開頭，再接售票櫃檯。",
    },
    {
      id: "grammar-wh-train-leaves", title: "問發車鐘點",
      prompt: "選出「這班火車幾點發車？」的英文句子。",
      options: [["leaves", "What time does the train leaves?", ""], ["leave", "What time does the train leave?", ""], ["where", "Where does the train leave?", ""]],
      accept: ["leave"], model: "What time does the train leave?",
      explanation: "鐘點用 `What time`，而 `does` 後的主要動詞用原形 `leave`。", retry: "題目問鐘點。也要留意用了 `does` 之後，動詞要用哪種形式。",
    },
    {
      id: "grammar-wh-platform", title: "問是哪個月台",
      prompt: "用 `Which` 開頭，問這班火車在哪個月台。可用 `it` 指火車。",
      accept: [/^which platform (?:is (?:it|the train) on|does (?:it|the train) (?:leave|depart) from)$/u], model: "Which platform is the train on?",
      explanation: "用 `Which platform` 指明你要問月台，`is the train on` 交代是這班火車所在的月台。", retry: "先寫 `Which platform`，再接 `is the train on` 或用 `it` 代替 `the train`。",
    },
  ],
  final: {
    id: "grammar-wh-tainan-train", title: "向站務人員確認台南方向的車次", multiline: true,
    artifact: { type: "station", title: "Train Information", lines: ["Destination: Tainan", "Departure time: Check at the counter", "Platform: Check at the counter"] },
    prompt: "你要搭去台南的火車。先確認發車時間，再問月台。請分別用 `What time` 和 `Which platform` 問兩個問題。",
    accept: [new RegExp(
      String.raw`^(?:excuse me )?what time does (?:the train(?: to tainan)?|it) (?:leave|depart) ` +
      String.raw`(?:and )?which platform (?:is (?:it|the train(?: to tainan)?) on|does (?:it|the train(?: to tainan)?) (?:leave|depart) from)$`, "u",
    )],
    model: "What time does the train to Tainan leave? Which platform is it on?",
    explanation: "第一句用 `What time` 問發車鐘點，第二句用 `Which platform` 問月台。`it` 可以指前一句的火車。",
    retry: "用 `What time does … leave?` 問時間，再用 `Which platform …?` 問月台。",
  },
  relatedLesson: "directions-transit",
};

const someAny = {
  id: "grammar-some-any",
  number: 12,
  title: "可數與不可數名詞 some／any",
  scene: "出門前確認冰箱裡有什麼",
  goal: "辨認可數與不可數名詞，並用 `some`、`any` 確認家中食材。",
  minutes: 9,
  grammar: {
    context: "晚餐前，兩個人先檢查冰箱和櫥櫃，再決定要買什麼。",
    examples: [
      { speaker: "家人", en: "We have some rice. Do we have any tomatoes?", zh: "我們有一些米。家裡有番茄嗎？" },
      { speaker: "你", en: "No, we don't have any tomatoes.", zh: "沒有，我們沒有番茄。" },
    ],
    rule: "一個一個數得出來的食材，如雞蛋，用可數名詞。牛奶、米等食材在這裡用不可數名詞，數量可以用杯、盒或袋來表示。",
    caption: "確認食材時搭配的名詞形式",
    patterns: [
      { label: "肯定句說有一些", form: "`some` + 複數或不可數名詞", example: "We have some eggs and some milk.", zh: "我們有一些雞蛋和牛奶。" },
      { label: "還不確定有沒有", form: "`any` 用在這類問句", example: "Do we have any milk?", zh: "家裡有牛奶嗎？" },
      { label: "說完全沒有", form: "`don't have any`", example: "We don't have any tomatoes.", zh: "我們沒有番茄。" },
    ],
    note: "`some` 和 `any` 都能搭配 `eggs` 這類複數名詞，也都能搭配 `milk` 這類不可數名詞。要問是否還有食材時，常用 `any`。",
    comparisons: [
      { title: "直接數雞蛋，用容器數牛奶", lines: [["可數", "two eggs"], ["用盒數數量", "two cartons of milk"]],
        explanation: "雞蛋可以直接數。想說兩盒牛奶時，變成複數的是 `carton`，牛奶仍是 `milk`。" },
      { title: "說已經有和詢問有沒有", lines: [["說手邊有", "We have some rice."], ["還不確定", "Do we have any rice?"]],
        explanation: "這裡用 `some` 回報有米，用 `any` 詢問有沒有米。" },
    ],
  },
  practice: [
    {
      id: "grammar-some-countable-eggs", title: "選出清單上正確的名詞形式",
      prompt: "冰箱裡有幾顆完整的雞蛋和一些牛奶。請選出符合情況的句子。",
      options: [["egg-milk", "We have some egg and some milk.", ""], ["eggs-milks", "We have some eggs and some milks.", ""], ["eggs-milk", "We have some eggs and some milk.", ""]],
      accept: ["eggs-milk"], model: "We have some eggs and some milk.",
      explanation: "題目說有一些完整的雞蛋，用複數 `eggs`。這裡的 `milk` 指牛奶本身。", retry: "把一顆一顆的雞蛋和裝在一起的牛奶分開想，找出對應的名詞形式。",
    },
    {
      id: "grammar-some-has-rice", title: "說家裡還有一些米",
      prompt: "填入 `some` 或 `any`。`We have ___ rice.`",
      accept: [/^(?:some|we have some rice)$/u], model: "some",
      explanation: "這句肯定家裡有米，可以用 `some rice`。", retry: "這句在回報手邊已經有的食材，選出適合肯定句的字。",
    },
    {
      id: "grammar-some-no-tomatoes", title: "說手邊完全沒有番茄",
      prompt: "用 `We don't have` 開頭，再用 `any` 說「我們沒有番茄」。",
      accept: [/^we do not have any tomatoes$/u], model: "We don't have any tomatoes.",
      explanation: "否定句可以用 `don't have any`。番茄是可數名詞，這裡用 `tomatoes`。", retry: "把 `any` 放在複數 `tomatoes` 前面，接在 `We don't have` 後。",
    },
  ],
  final: {
    id: "grammar-some-fridge-check", title: "和家人確認冰箱裡的食材", multiline: true,
    artifact: { type: "card", title: "Fridge Check", lines: ["Eggs: In the fridge", "Milk: Please check"] },
    prompt: "先用 `some` 告訴家人冰箱有一些雞蛋，再用 `any` 問有沒有牛奶。寫成兩句英文。",
    accept: [/^(?:we have|there are) some eggs(?: in the fridge)? (?:and )?(?:do (?:we|you) have|is there) any milk(?: in the fridge)?$/u],
    model: "We have some eggs. Do we have any milk?",
    explanation: "`some eggs` 回報已確認的雞蛋，`any milk` 用來問還不確定有沒有的牛奶。",
    retry: "先寫有雞蛋的肯定句，再問有沒有牛奶。留意 `eggs` 和 `milk` 的形式。",
  },
};

const quantityQuestions = {
  id: "grammar-how-many-much",
  number: 13,
  title: "用 how many／how much 詢問數量",
  scene: "準備社團活動的用品",
  goal: "依名詞能否直接數，選 `How many` 或 `How much` 問所需數量。",
  minutes: 8,
  grammar: {
    context: "兩位組員在辦社團聚會，分頭準備杯子和飲用水。",
    examples: [
      { speaker: "組員", en: "How many cups do we need?", zh: "我們需要幾個杯子？" },
      { speaker: "你", en: "Ten cups. How much water do we need?", zh: "十個。那我們需要多少水？" },
    ],
    rule: "可直接數的名詞，用 `How many` 加複數名詞。問水、米等用量時，用 `How much` 加不可數名詞。",
    caption: "問個數、用量和價格",
    patterns: [
      { label: "問個數", form: "`How many` + 複數名詞", example: "How many cups do we need?", zh: "我們需要幾個杯子？" },
      { label: "問用量", form: "`How much` + 不可數名詞", example: "How much water do we need?", zh: "我們需要多少水？" },
      { label: "問價格", form: "`How much is` + 品項", example: "How much is this bottle of water?", zh: "這瓶水多少錢？" },
    ],
    note: "如果改數瓶子，就能問 `How many bottles of water do we need?`。這時直接數的是 `bottles`。",
    comparisons: [
      { title: "同樣是水，也能問不同數量", lines: [["問水的用量", "How much water do we need?"], ["問瓶數", "How many bottles of water do we need?"]],
        explanation: "第一句以用量回答，例如兩公升。第二句要回答瓶數。" },
      { title: "How much 也能問價格", lines: [["問冰塊的用量", "How much ice do we need?"], ["問一袋冰塊的價格", "How much is a bag of ice?"]],
        explanation: "看 `How much` 後面是用量的名詞，還是 `is` 加上要詢價的品項。" },
    ],
  },
  practice: [
    {
      id: "grammar-quantity-how-many", title: "問需要印幾張名牌",
      prompt: "填入 `many` 或 `much`。`How ___ name tags do we need?`",
      accept: [/^(?:many|how many name tags do we need)$/u], model: "many",
      explanation: "名牌可以一張張數，所以用 `How many name tags`。", retry: "題目在問名牌的張數。用可直接數出來的問法。",
    },
    {
      id: "grammar-quantity-how-much", title: "問需要多少冰塊",
      prompt: "選出問活動需要多少冰塊的句子。題目要問整體用量。",
      options: [["price", "How much is the ice?", ""], ["many", "How many ice do we need?", ""], ["amount", "How much ice do we need?", ""]],
      accept: ["amount"], model: "How much ice do we need?",
      explanation: "把 `ice` 當成整體用量時，用 `How much ice`。", retry: "在這題，冰塊是當成一批的用量，找問用量的 `How much` 句子。",
    },
    {
      id: "grammar-quantity-bottles", title: "把水改成按瓶數",
      prompt: "用 `How many` 問『我們需要幾瓶水？』。",
      accept: [/^how many (?:bottles of water|water bottles) do we need$/u], model: "How many bottles of water do we need?",
      explanation: "`bottles of water` 可以按瓶計算，因此用 `How many`。", retry: "在 `How many` 後接 `bottles of water`，再問我們需要多少。",
    },
  ],
  final: {
    id: "grammar-quantity-club-supplies", title: "向主辦人確認杯子和水的用量", multiline: true,
    artifact: { type: "card", title: "Club Event Supply List", lines: ["Paper cups: Quantity to confirm", "Drinking water: Amount to confirm"] },
    prompt: "請先問活動需要幾個紙杯，再問需要多少飲用水。水以用量詢問。請各寫一個英文問句。",
    accept: [/^how many (?:paper )?cups (?:do (?:we|you) need|should (?:we|i) bring)(?: for the (?:club )?event)? (?:and )?how much (?:drinking )?water (?:do (?:we|you) need|should (?:we|i) bring)(?: for the (?:club )?event)?$/u],
    model: "How many paper cups do we need? How much drinking water do we need?",
    explanation: "紙杯按個數問，用 `How many`。水按用量問，用 `How much`。",
    retry: "先找出哪項是能一個個數的，再選 `How many` 或 `How much`。",
  },
  relatedLesson: "shopping-sizes",
};

const articlesInContext = {
  id: "grammar-a-an-the",
  number: 14,
  title: "a／an 和 the 怎麼選",
  scene: "拿到外帶餐點後分給朋友",
  goal: "先用 `a` 或 `an` 提到一項餐點，再用 `the` 指同一項餐點。",
  minutes: 8,
  grammar: {
    context: "午餐買回來了。你跟同伴說自己買了什麼，再分配餐點。",
    examples: [
      { speaker: "你", en: "I got a sandwich and a drink.", zh: "我買了一份三明治和一杯飲料。" },
      { speaker: "你", en: "The sandwich is for you. I'll have the drink.", zh: "那份三明治給你，飲料我喝。" },
    ],
    rule: "剛提到一個對方還無法辨認的物品時，常用 `a` 或 `an`。對方可以從前文或現場知道你指哪一個時，可以用 `the`。",
    caption: "第一次提到和再次指同一個物品",
    patterns: [
      { label: "先提到一個物品", form: "`a`／`an`", example: "I bought a sandwich.", zh: "我買了一份三明治。" },
      { label: "回指前面那一個", form: "`the`", example: "The sandwich is for you.", zh: "那份三明治給你。" },
      { label: "現場看得出是哪一個", form: "`the`", example: "Could you pass me the tray?", zh: "可以把那個托盤遞給我嗎？" },
    ],
    note: "還記得第 4 課的 `a` 和 `an` 嗎？用哪一個取決於下一個字的開頭聲音，例如 `an orange`。",
    comparisons: [
      { title: "下一句還在說同一個東西", lines: [["先介紹", "I bought an orange."], ["再指那一顆", "The orange is for you."]],
        explanation: "第二句的橘子已在前文出現，對方知道你指哪一顆。" },
      { title: "情境清楚時也能用 the", lines: [["想要任一張椅子", "I need a chair."], ["指眼前那張椅子", "Can you move the chair?"]],
        explanation: "當你和對方都知道要搬哪張椅子，就可以用 `the chair`。" },
    ],
  },
  practice: [
    {
      id: "grammar-definite-first-mention", title: "第一次提到買了一顆橘子",
      prompt: "填入冠詞。你正在第一次說自己買了一顆橘子。`I bought ___ orange.`",
      accept: [/^(?:an|i bought an orange)$/u], model: "an",
      explanation: "先提到一顆橘子，用 `an orange`。`orange` 的開頭是母音。", retry: "對方第一次聽到你買橘子。想想 `orange` 的第一個音。",
    },
    {
      id: "grammar-definite-referring-back", title: "再指同一顆橘子",
      prompt: "剛說完 `I bought an orange.`，接著說那顆橘子給對方。請選自然的說法。",
      options: [["an", "An orange is for you.", ""], ["the", "The orange is for you.", ""], ["a", "A orange is for you.", ""]],
      accept: ["the"], model: "The orange is for you.",
      explanation: "這顆橘子就是前一句提到的那顆，所以用 `the orange`。", retry: "你指的是已經提過的橘子，請選能指向那一顆的冠詞。",
    },
    {
      id: "grammar-definite-visible-tray", title: "請對方拿眼前那個托盤",
      prompt: "桌上只有一個托盤。用 `Can you` 或 `Could you` 開頭，請朋友把那個托盤遞給你。",
      accept: [/^(?:can|could) you (?:please )?(?:pass|hand) (?:me the tray|the tray to me)(?: please)?$/u], model: "Could you pass me the tray?",
      explanation: "現場看得出你指的是哪一個托盤，因此用 `the tray`。", retry: "用 `pass me` 表達遞給我，並用冠詞指明桌上已知的托盤。",
    },
  ],
  final: {
    id: "grammar-definite-lunch-share", title: "告訴朋友哪一份餐點給他", multiline: true,
    artifact: { type: "card", title: "Lunch Pickup", lines: ["1 sandwich", "1 drink"] },
    prompt: "先說你買了一份三明治和一杯飲料，再指出那份三明治是給對方的。請用 `a` 先介紹兩項餐點，再用 `the` 指三明治。",
    accept: [/^i (?:bought|got|ordered|picked up) (?:a sandwich and a drink|a drink and a sandwich) (?:and )?(?:the sandwich is (?:for you|yours)|you can have the sandwich)$/u],
    model: "I bought a sandwich and a drink. The sandwich is for you.",
    explanation: "第一次提到時是 `a sandwich`。第二句講的是前面那份，改用 `the sandwich`。",
    retry: "用 `a sandwich` 和 `a drink` 先介紹買了什麼，再用 `the sandwich` 指同一份三明治。",
  },
};

const comparisons = {
  id: "grammar-comparatives-superlatives",
  number: 15,
  title: "比較級與最高級",
  scene: "看行程選最快的交通方式",
  goal: "比較兩個方案，並用最高級向同行的朋友推薦其中最快的一個。",
  minutes: 9,
  grammar: {
    context: "兩位朋友要準時抵達活動會場，先查三種交通方式的預估時間。",
    examples: [
      { speaker: "朋友", en: "The train is faster than the bus.", zh: "火車比公車快。" },
      { speaker: "你", en: "A taxi is the fastest, but it's more expensive.", zh: "搭計程車最快，但也比較貴。" },
    ],
    rule: "比較兩種方式可用比較級加 `than`。要從多個方案選出程度最高的一個，常用 `the` 加最高級。",
    caption: "比較兩個方案和選出第一名",
    patterns: [
      { label: "比較誰比較快", form: "`faster than`", example: "The train is faster than the bus.", zh: "火車比公車快。" },
      { label: "說誰是最快的", form: "`the fastest`", example: "A taxi is the fastest option.", zh: "搭計程車是最快的選項。" },
      { label: "用較長的形容詞比較", form: "`more expensive`／`the most expensive`", example: "A taxi is more expensive than the bus.", zh: "搭計程車比搭公車貴。" },
    ],
    note: "`fast` 可加 `-er` 或 `-est`。像 `expensive` 這類較長的形容詞，通常把 `more` 或 `most` 放在前面。",
    comparisons: [
      { title: "兩個相比，或從三個選最快", lines: [["比較兩個", "The train is faster than the bus."], ["選這次最快的方案", "A taxi is the fastest."]],
        explanation: "要交代比較對象就用 `than`。要在已知的幾個方案裡說哪個最快，可以用 `the fastest`。" },
      { title: "先看形容詞怎麼變", lines: [["直接變字尾", "faster / the fastest"], ["前面加 more 或 most", "more expensive / the most expensive"]],
        explanation: "`fast` 和 `expensive` 用兩種常見的變化方式。" },
    ],
  },
  practice: [
    {
      id: "grammar-comparison-faster", title: "說火車比公車快",
      prompt: "填入 `fast` 的適當形式。`The train is ___ than the bus.`",
      accept: [/^(?:faster|the train is faster than the bus)$/u], model: "faster",
      explanation: "`than` 後是比較對象，前面要用比較級 `faster`。", retry: "要比較兩個交通選項，想想 `fast` 的比較級字尾。",
    },
    {
      id: "grammar-comparison-most-expensive", title: "說出三種方式中最貴的一種",
      prompt: "選出『計程車是最貴的選項』的正確句子。",
      options: [["more", "A taxi is the more expensive option.", ""], ["most", "A taxi is the most expensive option.", ""], ["suffix", "A taxi is the expensivest option.", ""]],
      accept: ["most"], model: "A taxi is the most expensive option.",
      explanation: "從三種已知方式選最貴的，用 `the most expensive`。", retry: "這題要選出三種方式中最貴的，想想 `most` 可以怎麼搭配。",
    },
    {
      id: "grammar-comparison-more-expensive", title: "比較計程車和公車的車資",
      prompt: "填入 `expensive` 的比較級。`A taxi is ___ than the bus.`",
      accept: [/^(?:more expensive|a taxi is more expensive than the bus)$/u], model: "more expensive",
      explanation: "`expensive` 的比較級是 `more expensive`。", retry: "要比較兩個選項，試著在 `expensive` 前面加比較級需要的字。",
    },
  ],
  final: {
    id: "grammar-comparison-fastest-route", title: "推薦最快的交通方式", multiline: true,
    artifact: { type: "card", title: "Travel Times for This Trip", lines: ["Bus: 35 minutes", "MRT: 25 minutes", "Taxi: 15 minutes"] },
    prompt: "請依上方行程表先說捷運比公車快，再說計程車是三種方式中最快的。可以用 `fast` 或 `quick` 的比較級和最高級。",
    accept: [/^(?:(?:the )?(?:mrt|metro|subway)|taking the (?:mrt|metro|subway)) is (?:faster|quicker) than (?:taking )?the bus (?:and |but )?(?:(?:a |the )?taxi|taking a taxi) is the (?:fastest|quickest)(?: (?:option|way)| of the three| way to get there)?$/u],
    model: "The MRT is faster than the bus. A taxi is the fastest.",
    explanation: "`faster than the bus` 說明捷運和公車的比較，`the fastest` 推薦預估時間最短的計程車。",
    retry: "先把捷運和公車用比較級連起來，再用最高級指出三種方案裡最快的是哪個。",
  },
  relatedLesson: "directions-transit",
};

export const grammarQuestionsAndQuantity = [whQuestions, someAny, quantityQuestions, articlesInContext, comparisons];
