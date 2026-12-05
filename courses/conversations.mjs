const greeting = {
  id: "introductions",
  number: 1,
  title: "打招呼與自我介紹",
  scene: "第一次見面",
  goal: "向新同學介紹姓名和家鄉，再問對方一個問題。",
  task: "你到新社團報到，旁邊坐著第一次見面的同學。打招呼、說出名字和來自哪裡，再問一個問題讓對話繼續。",
  artifact: { type: "card", title: "Club Meetup", lines: ["Hello, my name is Mia.", "I'm from Taichung."] },
  dialogue: {
    tip: "留意兩位同學怎麼介紹自己，以及問了什麼。",
    speakers: ["Mia", "Leo"],
    speakersLang: "en",
    lines: [
      [0, "Hi, I'm Mia. What's your name?", "嗨，我是 `Mia`。你叫什麼名字？"],
      [1, "I'm Leo. Nice to meet you.", "我是 `Leo`。很高興認識你。"],
      [0, "Nice to meet you, too. Where are you from?", "我也很高興認識你。你來自哪裡？"],
      [1, "I'm from Tainan. How about you?", "我來自台南。你呢？"],
      [0, "I'm from Taichung.", "我來自台中。"],
    ],
  },
  drillPrompt: "先跟讀 `Mia` 的句子，再換成 `Leo` 和台南。也可以換成自己或虛構人物的名字、城市。",
  drills: [
    { en: "Hi, I'm Mia.", zh: "嗨，我是 `Mia`。", note: "`I'm` 是 `I am` 的縮寫。" },
    { en: "Hi, my name is Leo.", zh: "嗨，我叫 `Leo`。" },
    { en: "I'm from Tainan. How about you?", zh: "我來自台南。你呢？" },
  ],
  practice: [
    {
      id: "intro-hometown", title: "說出你的家鄉", en: "Where are you from?",
      prompt: "這一題先扮演來自台中的 `Mia`。請用英文回答。",
      accept: [/^(?:(?:hi|hello) )?(?:(?:i am from|i come from|from) )?taichung(?: city)?$/u],
      model: "I'm from Taichung.",
      explanation: "`I'm from` 加上地名，就能回答自己來自哪裡。",
      retry: "你要說的是台中。可以用 `I'm from` 開頭。",
    },
  ],
  final: {
    id: "intro-meetup", title: "認識新同學", multiline: true,
    prompt: "寫一段簡短的英文自我介紹。說出名字、來自哪裡，再問對方叫什麼名字或來自哪裡。可以使用虛構的名字和地名。",
    accept: [new RegExp(
      String.raw`^(?:(?:hi|hello|hey)(?: there)? )?(?:(?:my name is|i am|call me) (?!not |from )` +
      String.raw`[\p{L}\p{M}][\p{L}\p{M}' ]*?)(?: (?:and )?(?:i am from|i come from)| from) (?!not )` +
      String.raw`[\p{L}\p{M}][\p{L}\p{M}' ]*?(?: nice to meet you)? ` +
      String.raw`(?:what is your name|may i ask your name|where are you from|where do you come from|how about you|what about you|and you)$`,
      "u",
    )],
    model: "Hi, I'm Mia. I'm from Taichung. Where are you from?",
    explanation: "先說名字與家鄉，再把話題交給對方。`How about you?` 也能接在介紹完家鄉之後。",
    retry: "確認有名字、家鄉和一個問句。可以照範例排列，再換成你的內容。",
  },
};

const libraryNotice = {
  type: "notice",
  title: "West Library · Opening Hours",
  lines: ["Mon–Fri: 9:00 a.m.–6:00 p.m.", "Sat: 10:00 a.m.–4:00 p.m.", "Sun: Closed"],
};

const libraryHours = {
  id: "numbers-hours",
  number: 2,
  title: "數字、時間與營業資訊",
  scene: "圖書館開放告示",
  goal: "聽辨兩組容易混淆的數字，從告示找出週六開放時間。",
  task: "你想在週六借書。先認識容易聽錯的數字，再看圖書館告示，確認上午幾點開門、下午幾點關門。",
  artifact: libraryNotice,
  dialogue: {
    tip: "先聽星期五與星期六的兩個關門時間。",
    speakers: ["讀者", "館員"],
    lines: [
      [0, "What time does the library close on Friday?", "圖書館星期五幾點關門？"],
      [1, "It closes at six p.m.", "下午六點關門。", "It closes at six P M."],
      [0, "What about Saturday?", "那星期六呢？"],
      [1, "We're open from ten a.m. to four p.m. on Saturdays.", "星期六的開放時間是上午十點到下午四點。", "We're open from ten A M to four P M on Saturdays."],
    ],
  },
  drillPrompt: "跟讀下面兩組數字。注意單獨念這些數字時，`-teen` 的重拍常在後面，`-ty` 的重拍在前面。",
  drills: [
    { en: "Fifteen. Fifty.", zh: "十五。五十。", note: "可以先慢慢跟讀，再用正常速度說一次。" },
    { en: "Thirteen. Thirty.", zh: "十三。三十。" },
    { en: "We close at four p.m.", zh: "我們下午四點關門。", spoken: "We close at four P M." },
    { en: "We close at six p.m.", zh: "我們下午六點關門。", spoken: "We close at six P M." },
  ],
  practice: [
    {
      id: "hours-fifteen", title: "聽辨 15 和 50",
      listen: { text: "Room fifteen.", label: "聽一個房間號碼。" }, prompt: "你聽到的是哪一個房間？",
      options: [["fifty", "Room 50", ""], ["fifteen", "Room 15", ""]], accept: ["fifteen"], model: "Room 15",
      explanation: "音訊說的是 `fifteen`，數字 15，結尾是 `-teen`。",
      retry: "再聽一次房間號碼，注意後半的 `-teen` 音。",
    },
    {
      id: "hours-thirty", title: "聽辨 13 和 30",
      listen: { text: "Thirty minutes.", label: "聽一段等候時間。" }, prompt: "館員說要等幾分鐘？",
      options: [["thirteen", "13 minutes", ""], ["thirty", "30 minutes", ""]], accept: ["thirty"], model: "30 minutes",
      explanation: "`thirty` 是 30。這個單字的重音在前面。",
      retry: "留意語音的重拍和結尾，再選一次。",
    },
  ],
  final: {
    id: "hours-saturday", title: "確認週六開放時間", en: "What time is the library open on Saturday?",
    artifact: libraryNotice,
    prompt: "朋友想約你週六去圖書館。根據告示，選出週六的開放時段。",
    options: [["weekday", "9 a.m. to 6 p.m.", ""], ["closed", "Closed all day", ""], ["saturday", "10 a.m. to 4 p.m.", ""]],
    accept: ["saturday"], model: "10 a.m. to 4 p.m.",
    explanation: "`Sat` 是星期六。這一列寫著上午 10 點到下午 4 點。",
    retry: "先找到告示上的 `Sat`，再看同一列的開門與關門時間。",
  },
};

const shopping = {
  id: "shopping-sizes",
  number: 4,
  title: "購物、價格與尺寸",
  scene: "服飾店試衣間",
  goal: "詢問衣服的價格、尺寸，並開口請求試穿。",
  task: "你在服飾店看到一件喜歡的 T 恤。問店員價格，確認有中號，再問可不可以試穿。",
  artifact: { type: "tag", title: "Cotton T-shirt", lines: ["NT$450", "Sizes: Small · Medium · Large"] },
  dialogue: {
    tip: "留意客人怎麼問價格、尺寸和試穿。",
    speakers: ["店員", "客人"],
    lines: [
      [0, "Hi! Can I help you?", "你好！需要幫忙嗎？"],
      [1, "How much is this T-shirt?", "這件 T 恤多少錢？"],
      [0, "It's four hundred and fifty Taiwan dollars.", "新台幣四百五十元。"],
      [1, "Do you have it in a medium?", "這件有中號嗎？"],
      [0, "Yes, here you go.", "有，這件給你。"],
      [1, "Can I try it on?", "我可以試穿嗎？"],
      [0, "Of course. The fitting room is over there.", "當然可以。試衣間在那邊。"],
    ],
  },
  drillPrompt: "跟讀詢價句，把 `this T-shirt` 換成 `this jacket`，再練習問有沒有大號和能不能試穿。",
  drills: [
    { en: "How much is this T-shirt?", zh: "這件 T 恤多少錢？" },
    { en: "How much is this jacket?", zh: "這件外套多少錢？" },
    { en: "Do you have it in a large?", zh: "這有大號嗎？" },
    { en: "Could I try this on?", zh: "我可以試穿這件嗎？", note: "用 `Can I` 或 `Could I` 都能提出請求。" },
  ],
  practice: [
    {
      id: "shopping-price", title: "先問價格", en: "Hi! Can I help you?",
      prompt: "你想知道手上這件 T 恤多少錢。用英文詢價。",
      accept: [/^(?:(?:hi|hello|yes|excuse me) )?(?:how much(?: is (?:this(?: t shirt| shirt)?|it|the (?:t )?shirt)| does (?:this(?: t shirt| shirt)?|it|the (?:t )?shirt) cost)?|what is the price(?: of (?:this(?: t shirt| shirt)?|the (?:t )?shirt))?)(?: please| thank you)?$/u],
      model: "How much is this T-shirt?",
      explanation: "`How much is…?` 可以用來詢問眼前一件商品的價格。",
      retry: "從 `How much` 開始，再說你指的是哪一件商品。",
    },
  ],
  final: {
    id: "shopping-fitting", title: "在服飾店開口試穿", multiline: true,
    prompt: "你想試穿中號外套。用英文先問店員這件有沒有中號，再問可不可以試穿。",
    artifact: { type: "tag", title: "Denim Jacket", lines: ["NT$980", "Sizes: Small · Medium · Large"] },
    accept: [new RegExp(
      String.raw`^(?:(?:excuse me|hi|hello) )?(?:do you have (?:it|one|this(?: jacket)?|the jacket) in (?:a )?(?:size )?medium|` +
      String.raw`do you have (?:a )?medium(?: size| jacket| one)?|is (?:it|this(?: jacket)?) available in (?:a )?medium)` +
      String.raw`(?: please)? (?:and )?(?:can|could|may) i try (?:it|this(?: jacket)?|that(?: one)?|one) on(?: please| thanks| thank you)?$`,
      "u",
    )],
    model: "Do you have this in a medium? Can I try it on?",
    explanation: "先用 `in a medium` 問尺寸，再用 `try it on` 問能不能試穿。",
    retry: "先把尺寸說清楚，再加一句詢問是否能試穿。",
  },
};

const directions = {
  id: "directions-transit",
  number: 5,
  title: "問路與搭車",
  scene: "捷運出口與公車站牌",
  goal: "聽懂從哪個出口出去、往哪裡轉，再從站牌找出路線。",
  task: "你剛下捷運，要到街上的公車站搭車去市政府。問站務人員走哪個出口，再看站牌確認公車路線。",
  artifact: { type: "station", title: "Park Station · Exits", lines: ["Exit 1 → Riverside Park", "Exit 2 → Bus Stop", "Exit 3 → Market"] },
  dialogue: {
    tip: "先聽出口號碼和轉彎方向。",
    speakers: ["旅客", "站務人員"],
    lines: [
      [0, "Excuse me, how do I get to the bus stop?", "不好意思，請問公車站怎麼走？"],
      [1, "Take Exit Two. Turn left when you get outside.", "走二號出口，出去後左轉。"],
      [0, "Is the bus stop far?", "公車站遠嗎？"],
      [1, "No, it's right next to the exit.", "不遠，就在出口旁邊。"],
      [0, "Thanks for your help!", "謝謝你的幫忙！"],
    ],
  },
  drillPrompt: "先跟讀問路句，把 `the bus stop` 換成 `the market`，再練習左右兩種方向。",
  drills: [
    { en: "How do I get to the bus stop?", zh: "公車站怎麼走？" },
    { en: "How do I get to the market?", zh: "市場怎麼走？" },
    { en: "Take Exit Two and turn left.", zh: "走二號出口，然後左轉。" },
    { en: "Take Exit Three and turn right.", zh: "走三號出口，然後右轉。" },
  ],
  practice: [
    {
      id: "route-exit", title: "找到出口和方向",
      listen: { text: "Take Exit Two. Turn left when you get outside.", label: "再聽一次站務人員的指引。" },
      prompt: "你要走哪個出口？出去後往哪邊轉？",
      options: [["one-left", "Exit 1 · Turn left", ""], ["two-right", "Exit 2 · Turn right", ""], ["two-left", "Exit 2 · Turn left", ""]],
      accept: ["two-left"], model: "Exit 2. Turn left.",
      explanation: "`Take Exit Two` 是走二號出口，`turn left` 是左轉。",
      retry: "再聽一次出口後的數字，以及 `turn` 後面的方向。",
    },
  ],
  final: {
    id: "route-city-hall", title: "選對前往市政府的公車", en: "Which bus goes to City Hall?",
    artifact: { type: "station", title: "Park Station · Bus Routes", lines: ["Route 12 → City Hall", "Route 21 → Riverside Park", "Route 33 → Main Station"] },
    prompt: "你已經走到站牌。看路線資訊，用英文告訴同行的朋友要搭哪一路公車。",
    accept: [/^(?:(?:take|you can take|we can take|we should take|we need to take|let us take) )?(?:the )?(?:(?:route|bus|number|bus number) )?(?:12|twelve)(?: bus)?(?: goes to city hall| to city hall)?(?: please)?$/u],
    model: "Take Route 12.",
    explanation: "站牌把 `Route 12` 和 `City Hall` 放在同一列。`Take` 在這裡是「搭乘」。",
    retry: "先在站牌上找到 `City Hall`，再說出前面的路線號碼。",
  },
};

const fridayMessage = {
  type: "message",
  title: "Message from Sam",
  lines: ["Hey! Are you free this Friday at 6 p.m.? Want to grab a bite?"],
};

const newMeetingTime = String.raw`(?:on |this )?saturday(?: at)? (?:3(?::00)?|three) ?(?:pm|in the afternoon)`;

const invitation = {
  id: "invitations-reschedule",
  number: 6,
  title: "邀約與改時間",
  scene: "朋友的邀約簡訊",
  goal: "接受或婉拒朋友的邀約，並寫一則提出新時間的簡訊。",
  task: "朋友想約你週五見面，但你週五有事。先練習怎麼答應或婉拒，再回覆簡訊並提出週六下午三點。",
  artifact: fridayMessage,
  dialogue: {
    tip: "聽聽對方怎麼婉拒，又怎麼提出新的時間。",
    speakers: ["Sam", "Joy"],
    speakersLang: "en",
    lines: [
      [0, "Do you want to meet on Friday?", "你想週五見面嗎？"],
      [1, "Sorry, I can't make it on Friday. How about Saturday at three?", "抱歉，我週五沒辦法。週六三點怎麼樣？"],
      [0, "Saturday at three works for me.", "週六三點我可以。"],
      [1, "Great! See you then.", "太好了！到時候見。"],
    ],
  },
  drillPrompt: "先跟讀接受邀約的句子，把週六換成週日。再練習婉拒和提議新的時間。",
  drills: [
    { en: "Saturday works for me.", zh: "週六我可以。" },
    { en: "Sunday works for me.", zh: "週日我可以。" },
    { en: "Sorry, I can't make it on Friday.", zh: "抱歉，我週五沒辦法。", note: "`can't make it` 在這裡指無法赴約。" },
    { en: "How about Saturday afternoon?", zh: "週六下午怎麼樣？" },
  ],
  practice: [
    {
      id: "invite-accept", title: "接受邀約", en: "How about Saturday at three?",
      prompt: "週六三點你有空。選一個自然的接受說法。",
      options: [["accept", "That works for me.", "這個時間我可以。"], ["decline", "Sorry, I can't make it.", "抱歉，我沒辦法。"], ["counter", "How about Sunday?", "週日怎麼樣？"]],
      accept: ["accept"], model: "That works for me.", explanation: "`works for me` 表示這個時間對你來說可行。",
      retry: "找出表示你可以在對方提議的時間見面的句子。",
    },
    {
      id: "invite-decline", title: "婉拒週五的邀約", en: "Can you meet on Friday?",
      prompt: "週五你沒空。先選一個禮貌的婉拒說法。",
      options: [["accept", "Friday works for me.", "週五我可以。"], ["decline", "Sorry, I'm busy on Friday.", "抱歉，我週五有事。"], ["confirm", "See you on Friday.", "週五見。"]],
      accept: ["decline"], model: "Sorry, I'm busy on Friday.", explanation: "用 `Sorry` 開頭，再簡單說明週五沒空。",
      retry: "找出說明你週五有事的句子。",
    },
  ],
  final: {
    id: "invite-new-time", title: "回覆一則改期簡訊", multiline: true,
    artifact: fridayMessage,
    prompt: "用英文回覆 `Sam`。婉拒週五，提議改成週六下午三點。可以用兩個短句。",
    accept: [new RegExp(
      String.raw`^(?:(?:hi|hey|hello)(?: sam)? )?(?:sorry(?: sam)? )?(?:(?:i am (?:busy|not free|not available)|i can ?not (?:make it|meet|go))` +
      String.raw`(?: (?:on |this )?friday)?|friday (?:does not work for me|is not good for me)) ` +
      String.raw`(?:(?:(?:how about|what about|(?:can|could) we (?:meet|do)|let us meet) )?${newMeetingTime}(?: instead| please)?|` +
      String.raw`(?:would|does) ${newMeetingTime} work(?: for you)?)$`,
      "u",
    )],
    model: "Sorry, I can't make it on Friday. How about Saturday at 3 p.m.?",
    explanation: "先交代週五不能赴約，再用 `How about…?` 提出新的日期和時間。",
    retry: "確認簡訊有婉拒週五，也有寫出週六、三點和下午。",
  },
};

export const otherConversations = [greeting, libraryHours, shopping, directions, invitation];
