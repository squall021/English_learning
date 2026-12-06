const repeatRequest = String.raw`(?:sorry |excuse me |i did not catch that )?(?:(?:can|could|would) you (?:please )?(?:say (?:that|it) again|repeat (?:that|it)(?: again)?)(?: for me)?(?: please)?|please (?:say (?:that|it) again|repeat (?:that|it)))`;
const pickupTime = String.raw`(?:(?:3 *: *15|3 15|three fifteen)(?: ?pm| (?:in the afternoon|this afternoon))?|(?:a )?quarter past three(?: ?pm| (?:in the afternoon|this afternoon))?|15 *: *15)`;

const askToRepeat = {
  id: "ask-to-repeat",
  number: 7,
  title: "聽不清楚時請對方重說",
  scene: "車站服務台領取物品",
  goal: "開口請對方重說或說慢一點，再用一句話確認自己聽到的數字或時間。",
  minutes: 9,
  task: "你在車站服務台領取物品，一時沒聽清楚號碼。如果只聽到一部分，可以請對方再說一次，再把聽到的資訊說回去核對。",
  artifact: { type: "notice", title: "Station Service Desk", lines: ["Lost and Found", "Please have your pickup number ready."] },
  dialogue: {
    tip: "先聽旅客怎麼請對方重說，再聽服務人員怎麼把號碼拆開念。",
    speakers: ["服務人員", "旅客"],
    lines: [
      [0, "Your pickup number is fifteen.", "你的領取號碼是十五號。"],
      [1, "Sorry, could you say that again?", "不好意思，可以再說一次嗎？"],
      [0, "Fifteen. One, five.", "十五。先是一，再來是五。"],
      [1, "Did you say fifteen?", "你是說十五號嗎？"],
      [0, "Yes, that's right.", "對，沒錯。"],
    ],
  },
  drillPrompt: "先跟讀兩種請求，再把最後一句的 `fifteen` 換成你聽到的號碼或時間。",
  drills: [
    { en: "Could you repeat that, please?", zh: "可以再說一次嗎？", note: "`Repeat` 表示把剛說過的話再說一遍。" },
    { en: "Could you speak more slowly, please?", zh: "可以說慢一點嗎？", note: "聽不及時，用 `more slowly` 表示希望對方放慢速度。" },
    { en: "Did you say fifty?", zh: "你是說五十嗎？", note: "把聽到的關鍵資訊放在 `Did you say ...?` 後面，讓對方確認。" },
  ],
  practice: [
    {
      id: "repeat-request", title: "請對方再說一次",
      en: "Your pickup number is thirteen.",
      prompt: "你剛才沒聽清楚號碼。請用英文請服務人員重說一次。",
      accept: [new RegExp(`^${repeatRequest}$`)], model: "Could you say that again, please?",
      explanation: "`Could you say that again?` 和 `Could you repeat that?` 都是在請對方重說剛才的話。",
      retry: "試著用 `Could you ...?` 開頭，讓對方知道你想再聽一次。",
    },
    {
      id: "repeat-slowly", title: "請對方說慢一點",
      en: "Go upstairs and turn left at the ticket machines.",
      prompt: "你聽到對方在說方向，但速度太快。請用英文請對方放慢速度。",
      accept: [/(?:^(?:sorry |excuse me )?(?:can|could|would) you (?:please )?|^please )(?:speak|talk|say (?:that|it)(?: again)?) (?:a (?:little|bit) )?(?:more slowly|slower)(?: please)?$/],
      model: "Could you speak more slowly, please?",
      explanation: "`More slowly` 或 `slower` 說明你需要對方把語速放慢。",
      retry: "用一句請求說明你希望對方怎麼調整速度。",
    },
  ],
  final: {
    id: "repeat-pickup-time", title: "確認新的領取時間",
    artifact: { type: "card", title: "Lost and Found", lines: ["Pickup time: Please confirm with staff."] },
    listen: { text: "Three fifteen p.m.", label: "播放服務人員重說的領取時間。", spoken: "Three fifteen {PM}." },
    prompt: "你第一次沒聽清楚時間。先寫一句話請服務人員重說，再播放答覆，寫一句英文確認時間。鐘點可以用數字或英文拼寫。",
    multiline: true,
    accept: [new RegExp(`^${repeatRequest} (?:(?:did you say|so(?: it is)?|is (?:that|it)) )?${pickupTime}(?: (?:right|is that (?:right|correct)))?$`)],
    model: "Could you repeat that, please? Did you say three fifteen p.m.?",
    explanation: "先請對方重說，再用 `Did you say ...?` 確認你聽到的是下午三點十五分。",
    retry: "確認回答同時包含請對方重說和核對時間。重播時留意小時、分鐘與時段。",
  },
};

const bookingStart = String.raw`(?:i would like to|we would like to|i want to|we want to|can i|could i|may i|can we|could we) (?:book|reserve) (?:a )?table for`;
const bookingName = String.raw`(?:(?:the|my) (?:last name|surname|name) is lin|(?:it is |that is )?under (?:the name )?lin|lin)(?: (?:that is |it is spelled |spelled )?l i n)?`;
const friday = String.raw`(?:on |this )?friday`;
const sixThirty = String.raw`(?:6 *: *30|6 30|six thirty|half past six)`;
const dinnerTime = String.raw`(?:${sixThirty}(?: ?pm| (?:in the evening|that evening))|18 *: *30)`;

const phoneReservation = {
  id: "phone-reservation",
  number: 8,
  title: "打電話訂位",
  scene: "打電話到餐廳",
  goal: "打電話說出用餐人數、星期與時間，留下姓氏並確認訂位資訊。",
  minutes: 10,
  task: "你想訂週六晚上七點的兩人桌。打電話給餐廳時，先說要訂幾位、哪一天和幾點。店員問姓名時，留下姓氏，再聽對方複誦訂位資訊。",
  artifact: { type: "card", title: "River Café", lines: ["Dinner Reservations", "Saturday · 7:00 p.m. · 2 guests"] },
  dialogue: {
    tip: "聽顧客先說訂位需求，再聽店員怎麼核對人數、時間和姓氏。",
    speakers: ["店員", "顧客"],
    lines: [
      [0, "Good evening, River Café. How can I help you?", "晚安，這裡是河畔咖啡館。請問需要什麼服務？"],
      [1, "I'd like to book a table for two on Saturday at seven p.m.", "我想訂週六晚上七點的兩人桌。", "I'd like to book a table for two on Saturday at seven {PM}."],
      [0, "Sure. May I have your last name?", "好的，請問您貴姓？"],
      [1, "Lin. That's L-I-N.", "我姓林，拼作 `L-I-N`。", "Lin. That's {LIN}."],
      [0, "Saturday at seven p.m. for two, under Lin.", "週六晚上七點，兩位，訂位姓氏是林。", "Saturday at seven {PM} for two, under Lin."],
      [1, "That's right. Thank you.", "沒錯，謝謝。"],
    ],
  },
  drillPrompt: "跟讀時替換 `for` 後的人數、`on` 後的星期和 `at` 後的時間。最後練習逐字拼出姓氏。",
  drills: [
    { en: "I'd like to book a table for two on Saturday at seven p.m.", zh: "我想訂週六晚上七點的兩人桌。", spoken: "I'd like to book a table for two on Saturday at seven {PM}." },
    { en: "Could I reserve a table for four on Sunday at noon?", zh: "我可以訂週日中午十二點的四人桌嗎？", note: "`Book a table` 和 `reserve a table` 都可以用來訂位。" },
    { en: "My last name is Lin. That's L-I-N.", zh: "我姓林，拼作 `L-I-N`。", spoken: "My last name is Lin. That's {LIN}." },
  ],
  practice: [
    {
      id: "booking-party-size", title: "告訴店員有幾位",
      en: "How many people will be in your party?",
      prompt: "店員想知道用餐人數。請用英語回答你們有兩位。",
      accept: [/^(?:two|2)(?: people| guests| of us)?(?: please)?$/, /^(?:there (?:are|will be) |a table for )(?:two|2)(?: people| guests| of us)?(?: please)?$/, /^(?:we are|we will be) (?:a party of )?(?:two|2)$/],
      model: "There will be two of us.",
      explanation: "訂位時 `party` 指一起用餐的一群人。`Two, please.` 也是自然的簡短回答。",
      retry: "店員只問人數。請把兩位用英文說出來。",
    },
    {
      id: "booking-spell-name", title: "拼出訂位姓氏",
      en: "How do you spell your last name?",
      prompt: "你姓 `Lin`。請逐字拼出三個字母，字母之間可用空格或連字號。也可以加上完整的回答。",
      accept: [/^(?:(?:my (?:last name|surname) is )?lin )?(?:(?:it is |that is )?(?:spelled|spelt) |that is |it is )?l i n$/],
      model: "Lin. That's L-I-N.",
      explanation: "把 `Lin` 讀成 `L-I-N`，店員就知道訂位簿上要寫哪些字母。",
      retry: "照著 `Lin` 的拼法，把三個字母一個一個寫出來。",
    },
    {
      id: "booking-confirm-details", title: "聽懂並確認訂位",
      listen: { text: "Saturday at seven p.m. for two, under Lin.", label: "聽店員複誦訂位資訊。", spoken: "Saturday at seven {PM} for two, under Lin." },
      prompt: "原本想訂週六晚上七點的兩人桌，姓 `Lin`。店員說的資訊都對時，選一句確認。",
      options: [["match", "That's right. Thank you.", "沒錯，謝謝。"], ["time", "Sorry, I meant six p.m.", "不好意思，我是指晚上六點。"], ["party", "Actually, there are three of us.", "其實我們有三位。"]],
      accept: ["match"], model: "That's right. Thank you.",
      explanation: "店員說的是週六晚上七點、兩位、姓 `Lin`。可以用 `That's right.` 確認。",
      retry: "重新播放，核對星期、時間、人數和姓氏。",
    },
  ],
  final: {
    id: "booking-new-restaurant", title: "替三位朋友訂一張桌",
    artifact: { type: "card", title: "Harbor Bistro", lines: ["Friday · 6:30 p.m.", "3 guests · Last name: Lin"] },
    en: "Good evening, Harbor Bistro. How can I help you?",
    prompt: "改打給上方這家餐廳。請用英文訂三人桌，說明是週五晚上六點半，再留下姓氏。可以用兩句話回答，鐘點也可用數字。",
    multiline: true,
    accept: [
      new RegExp(`^(?:hi |hello |good evening )?${bookingStart} (?:three|3)(?: people| guests)? (?:${friday} (?:at )?${dinnerTime}|(?:at )?${dinnerTime} ${friday}|${friday} evening (?:at )?${sixThirty}|(?:at )?${sixThirty} ${friday} evening) (?:please )?${bookingName}(?: please| thank you)?$`),
    ],
    model: "I'd like to book a table for three on Friday at 6:30 p.m. The name is Lin.",
    explanation: "`For three` 說明人數，`on Friday at 6:30 p.m.` 指定星期和鐘點，最後用 `The name is Lin.` 留下姓氏。",
    retry: "再看一次訂位卡，確認回答包含人數、星期、鐘點和姓氏。",
  },
};

export const listeningAndBooking = [askToRepeat, phoneReservation];
