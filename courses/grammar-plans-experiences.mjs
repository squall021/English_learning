const adviceAndRequirements = {
  id: "grammar-should-have-to",
  number: 16,
  title: "用 should／have to 說建議和要求",
  scene: "提醒朋友參加活動要準備什麼",
  goal: "讀活動通知，分清必須做與建議做的事，再用英文提醒朋友。",
  minutes: 8,
  grammar: {
    context: "你和朋友要參加社團工作坊。主辦方列出報到要求，也提供一些準備建議。",
    examples: [
      { speaker: "朋友", en: "Do I have to sign in at the door?", zh: "我一定要在門口簽到嗎？" },
      { speaker: "你", en: "Yes, you do. You should bring a pen, too.", zh: "要。你也可以帶一枝筆。" },
    ],
    rule: "通知寫著必須做的事，可以用 `have to`。提醒對方怎麼做比較好，可以用 `should`。兩個句型後面都接動詞原形。",
    caption: "把報到要求和準備建議說清楚",
    patterns: [
      { label: "必要的事", form: "`have to` + 動詞原形", example: "You have to sign in at the door.", zh: "你一定要在門口簽到。" },
      { label: "建議的做法", form: "`should` + 動詞原形", example: "You should bring a pen.", zh: "建議你帶一枝筆。" },
      { label: "確認是否必須", form: "`Do I have to` + 動詞原形", example: "Do I have to show my ticket?", zh: "我一定要出示票券嗎？" },
    ],
    note: "看通知時，`required` 表示有要求，`suggested` 表示建議。把通知轉述給朋友時，可以用不同句型表達這個差別。",
    comparisons: [
      { title: "同樣是帶東西，語氣有差", lines: [["規定要帶", "You have to bring your ticket."], ["建議可以帶", "You should bring a pen."]],
        explanation: "`have to` 交代規定，`should` 給對方一個建議。" },
      { title: "留意 to 放在哪裡", lines: [["有 to", "You have to sign in."], ["直接接原形", "You should sign in early."]],
        explanation: "`have to` 裡本來就有 `to`，`should` 後面直接接原形 `sign`。" },
    ],
  },
  practice: [
    {
      id: "grammar-advice-required-ticket", title: "轉述必須帶票券的規定",
      prompt: "通知寫 `Required: Bring your ticket.`，選出能表達規定的說法。",
      options: [["should", "You should bring your ticket.", ""], ["have-to", "You have to bring your ticket.", ""], ["should-to", "You should to bring your ticket.", ""]],
      accept: ["have-to"], model: "You have to bring your ticket.",
      explanation: "`Required` 表示這是規定，可以用 `have to` 表達。", retry: "這裡在說必須做的事，找表達必要性的 `have to`。",
    },
    {
      id: "grammar-advice-bring-pen", title: "建議朋友帶一枝筆",
      prompt: "填入空格。`You should ___ (bring) a pen.`",
      accept: [/^(?:bring|you should bring a pen)$/u], model: "bring",
      explanation: "`should` 直接接原形 `bring`。", retry: "空格在 `should` 後面，請填動詞原形。",
    },
    {
      id: "grammar-advice-ask-check-in", title: "確認是不是一定要簽到",
      prompt: "用 `Do I have to` 開頭，問主辦方你是不是一定要簽到。",
      accept: [/^do i have to (?:sign|check) in(?: at the door| at the entrance)?$/u], model: "Do I have to sign in?",
      explanation: "`Do I have to …?` 是在確認是不是必須做某件事。", retry: "用 `Do I have to` 開頭，再接 `sign in` 或 `check in`。",
    },
  ],
  final: {
    id: "grammar-advice-event-reminder", title: "傳出一則報到提醒", multiline: true,
    artifact: { type: "notice", title: "Workshop Check-in", lines: ["Required: Bring a photo ID", "Suggested: Arrive 10 minutes early"] },
    prompt: "用兩句英文提醒朋友。先用 `have to` 說明必須帶身分證件，再用 `should` 建議提前十分鐘到。",
    accept: [new RegExp(
      String.raw`^you have to bring (?:(?:your |a )photo id|(?:your |an )id(?: card)?|your identification) ` +
      String.raw`(?:and )?you should (?:arrive|get there|be there|show up) (?:at least )?(?:10|ten) minutes early$`, "u",
    )],
    model: "You have to bring your ID. You should arrive ten minutes early.",
    explanation: "用 `have to` 交代證件規定，用 `should` 提醒提早到是建議。",
    retry: "看清楚通知的 `Required` 和 `Suggested`，並檢查證件和提前十分鐘是否都寫到了。",
  },
};

const fridayClass = String.raw`i have (?:a )?class`;
const friday = String.raw`(?:on )?friday`;
const cannotMeet = String.raw`i can ?not (?:meet|make it)`;

const conjunctions = {
  id: "grammar-because-so-but",
  number: 17,
  title: "用 because／so／but 連接句子",
  scene: "在簡訊裡說明改期原因",
  goal: "用 `because` 交代理由、用 `so` 接結果，並用 `but` 補充轉折。",
  minutes: 9,
  grammar: {
    context: "朋友邀你週二見面。你那天有事，要解釋原因並提出另一個時間。",
    examples: [
      { speaker: "你", en: "I can't meet on Tuesday because I have practice.", zh: "我週二要練習，所以不能見面。" },
      { speaker: "你", en: "I have practice on Tuesday, so can we meet on Thursday instead?", zh: "我週二要練習，我們可以改到週四見嗎？" },
    ],
    rule: "想補充原因，用 `because`。前面已經說明原因，要接下來的結果或安排時，用 `so`。如果後一句和前一句有轉折，用 `but`。",
    caption: "依兩件事的關係選連接詞",
    patterns: [
      { label: "交代原因", form: "結果 + `because` + 原因", example: "I can't meet because I have practice.", zh: "我要練習，所以不能見面。" },
      { label: "接下來的結果", form: "原因 + `so` + 結果", example: "I have practice, so I can't meet.", zh: "我要練習，所以不能見面。" },
      { label: "提出轉折", form: "前一句 + `but` + 後一句", example: "I'm busy on Tuesday, but I'm free on Thursday.", zh: "我週二有事，但週四有空。" },
    ],
    note: "如果用 `because` 先說原因，例如 `Because I have practice, I can't meet.`，後半句直接接結果即可。",
    comparisons: [
      { title: "看原因擺在前面或後面", lines: [["原因在後", "I can't go because I have practice."], ["原因在前", "I have practice, so I can't go."]],
        explanation: "兩句都在說同一件事。用 `because` 引出原因，用 `so` 引出結果。" },
      { title: "用 but 表達另一個可行的時間", lines: [["先說有事", "I'm busy on Tuesday."], ["再補充轉折", "I'm busy on Tuesday, but I'm free on Thursday."]],
        explanation: "`but` 把週二有事和週四有空接在一起。" },
    ],
  },
  practice: [
    {
      id: "grammar-link-because", title: "解釋為什麼不能見面",
      prompt: "填入連接詞。`I can't meet ___ I have practice.` 後半句是原因。",
      accept: [/^(?:because|i cannot meet because i have practice)$/u], model: "because",
      explanation: "`I have practice` 是原因，用 `because` 接在結果後。", retry: "這句的後半段回答「為什麼」，選一個能引出原因的連接詞。",
    },
    {
      id: "grammar-link-so", title: "把結果接在原因後面",
      prompt: "填入連接詞。`I have practice, ___ I can't meet.` 後半句是結果。",
      accept: [/^(?:so|i have practice so i cannot meet)$/u], model: "so",
      explanation: "原因已在前半句，後半句的結果用 `so` 接上。", retry: "這次先說原因，請選能接出結果的字。",
    },
    {
      id: "grammar-link-but", title: "讓朋友知道另一天有空",
      prompt: "選出自然表達「我週二有事，但週四有空」的句子。",
      options: [["because", "I'm busy on Tuesday because I'm free on Thursday.", ""], ["so", "I'm busy on Tuesday, so I'm free on Thursday.", ""], ["but", "I'm busy on Tuesday, but I'm free on Thursday.", ""]],
      accept: ["but"], model: "I'm busy on Tuesday, but I'm free on Thursday.",
      explanation: "週四有空是轉折資訊，所以用 `but`。", retry: "想想週四有空是週二忙碌的原因、結果，還是另一個可行的選項。",
    },
  ],
  final: {
    id: "grammar-link-reschedule-message", title: "寫一則有理由的改期訊息", multiline: true,
    artifact: { type: "message", title: "Message from Sam", lines: ["Can we meet on Friday?", "Saturday also works for me."] },
    prompt: "週五你有課。用 `because` 或 `so` 說明原因，並用英文提議改到週六見面。",
    accept: [new RegExp(
      String.raw`^(?:(?:hi|hey|hello)(?: sam)? )?(?:sorry(?: sam)? )?` +
      String.raw`(?:${cannotMeet} ${friday} because ${fridayClass}|because ${fridayClass} ${friday} ${cannotMeet}(?: ${friday})?|${fridayClass} ${friday} so) ` +
      String.raw`(?:(?:can|could|shall) we meet (?:on )?saturday|(?:can|could) we (?:move (?:it|our meeting)|reschedule) to saturday|` +
      String.raw`how about (?:meeting )?(?:on )?saturday|let us meet (?:on )?saturday)(?: instead)?$`, "u",
    )],
    model: "I can't meet on Friday because I have class. Can we meet on Saturday instead?",
    explanation: "`because I have class` 交代理由，下一句提出週六。也可以先講有課，再用 `so` 接改期提議。",
    retry: "用 `because` 或 `so` 把有課和改期連起來，再確認你提議的是 `Saturday`。",
  },
  relatedLesson: "invitations-reschedule",
};

const gerundsAndInfinitives = {
  id: "grammar-enjoy-want-to",
  number: 18,
  title: "動名詞與不定詞 enjoy／want to",
  scene: "向社團說明興趣和想參加的活動",
  goal: "用 `enjoy + -ing` 表達喜歡的活動，並用 `want to + 動詞` 說出接下來想做什麼。",
  minutes: 8,
  grammar: {
    context: "社團招募時，幹部問新同學平常喜歡做什麼，以及想參加哪一場活動。",
    examples: [
      { speaker: "新同學", en: "I enjoy taking photos.", zh: "我喜歡拍照。" },
      { speaker: "新同學", en: "I want to join the weekend photo walk.", zh: "我想參加週末的攝影散步活動。" },
    ],
    rule: "說享受一項活動時，`enjoy` 後面接動詞的 `-ing` 形式。說想做某件事時，用 `want to` 加動詞原形。",
    caption: "說喜歡做什麼，也說接下來想做什麼",
    patterns: [
      { label: "享受一項活動", form: "`enjoy` + 動詞的 `-ing` 形式", example: "I enjoy taking photos.", zh: "我喜歡拍照。" },
      { label: "想做一件事", form: "`want to` + 動詞原形", example: "I want to join the photo walk.", zh: "我想參加攝影散步活動。" },
      { label: "介紹另一個人的目標", form: "`wants to` + 動詞原形", example: "Mia wants to try a new sport.", zh: "米雅想嘗試一項新的運動。" },
    ],
    note: "`taking photos` 在 `enjoy` 後面是「拍照這項活動」。加 `-ing` 的這個用法叫動名詞。",
    comparisons: [
      { title: "喜歡做的事和想嘗試的事", lines: [["平常喜歡", "I enjoy cycling."], ["想接著做的事", "I want to ride with the club."]],
        explanation: "`enjoy` 後接 `cycling`，`want to` 後接原形 `ride`。" },
      { title: "報名時選合適的字尾", lines: [["提到享受的活動", "I enjoy painting."], ["提到想報名的事", "I want to join the art club."]],
        explanation: "先選 `enjoy` 或 `want`，再用它需要搭配的動詞形式。" },
    ],
  },
  practice: [
    {
      id: "grammar-interest-taking-photos", title: "說自己喜歡拍照",
      prompt: "選出 `enjoy` 之後用法正確的句子。",
      options: [["to-take", "I enjoy to take photos.", ""], ["taking", "I enjoy taking photos.", ""], ["take", "I enjoy take photos.", ""]],
      accept: ["taking"], model: "I enjoy taking photos.",
      explanation: "`enjoy` 後面接 `taking photos`，表示喜歡拍照這項活動。", retry: "找出 `enjoy` 後面接動詞 `-ing` 形式的句子。",
    },
    {
      id: "grammar-interest-to-join", title: "說你想參加攝影活動",
      prompt: "填入 `join` 的適當形式。`I want ___ the photo walk.`",
      accept: [/^(?:to join|i want to join the photo walk)$/u], model: "to join",
      explanation: "`want` 後接 `to` 加原形 `join`。", retry: "說想做一件事時，用 `want to` 加原形動詞。",
    },
    {
      id: "grammar-interest-wants-to", title: "介紹米雅想嘗試的新活動",
      prompt: "填入 `want` 的適當形式。`Mia ___ to try a new sport.`",
      accept: [/^(?:wants|mia wants to try a new sport)$/u], model: "wants",
      explanation: "`Mia` 是第三人稱單數，用 `wants`。後面的 `try` 仍是原形。", retry: "這句講一個人的想法，想想 `want` 在這個主詞後面的字尾。",
    },
  ],
  final: {
    id: "grammar-interest-cycling-club", title: "向單車社留下報名留言", multiline: true,
    artifact: { type: "card", title: "Cycling Club Sign-up", lines: ["What do you enjoy?", "What would you like to do with us?"] },
    prompt: "先用 `enjoy` 寫你喜歡騎腳踏車，再用 `want to` 寫你想加入單車社。可以分成兩句。",
    accept: [/^i enjoy (?:cycling|biking|riding (?:a |my )?(?:bike|bicycle)) (?:and (?:i )?|i )want to join (?:the|a|your) (?:cycling|bike|biking|bicycle) club$/u],
    model: "I enjoy cycling. I want to join the cycling club.",
    explanation: "`enjoy cycling` 說出喜歡的活動，`want to join` 說出想加入社團的打算。",
    retry: "用 `-ing` 形式寫出喜歡的活動，再用 `want to join` 表達想加入。",
  },
  relatedLesson: "introductions",
};

const waitingForTheBus = String.raw`i was (?:still )?waiting for (?:the |a |my )?bus`;
const itStartedRaining = String.raw`it (?:started|began) (?:to rain|raining)`;

const pastContinuous = {
  id: "grammar-past-continuous",
  number: 19,
  title: "過去進行式搭配過去簡單式",
  scene: "告訴朋友當時在做什麼",
  goal: "用過去進行式交代當時的背景，再用過去簡單式說出發生的事。",
  minutes: 9,
  grammar: {
    context: "朋友問你昨天傍晚為什麼沒有看到訊息，你回想當時在做什麼。",
    examples: [
      { speaker: "朋友", en: "What were you doing when I sent the message?", zh: "我傳訊息給你的時候，你在做什麼？" },
      { speaker: "你", en: "I was riding my bike when you sent it.", zh: "你傳訊息來的時候，我正在騎腳踏車。" },
    ],
    rule: "要說過去某個時刻正在做什麼，可以用 `was` 或 `were` 加上 `-ing`。要說那時發生的一件事，可以用過去簡單式。",
    caption: "把當時的背景和發生的事件寫在一起",
    patterns: [
      { label: "主詞是 `I`、`he`、`she` 或 `it`", form: "`was` + 動詞的 `-ing` 形式", example: "I was riding my bike.", zh: "我那時正在騎腳踏車。" },
      { label: "主詞是 `you`、`we` 或 `they`", form: "`were` + 動詞的 `-ing` 形式", example: "They were waiting outside.", zh: "他們那時正在外面等。" },
      { label: "交代那時發生的事", form: "`when` + 主詞 + 過去式", example: "I was riding my bike when you called.", zh: "你打電話來時，我正在騎腳踏車。" },
    ],
    note: "也可以把背景放在前面，例如 `While I was riding my bike, you called.`。`while` 在這裡引出正在進行的動作。",
    comparisons: [
      { title: "已做的事與當時正在做的事", lines: [["簡單說這件事做過了", "I waited for the bus yesterday."], ["讓對方看到當時的情況", "I was waiting for the bus at seven."]],
        explanation: "`waited` 交代昨天做了什麼，`was waiting` 描述七點時正在做什麼。" },
      { title: "把背景和一件事接成一句", lines: [["背景在前", "I was cooking when the phone rang."], ["事件在前", "The phone rang while I was cooking."]],
        explanation: "兩句的背景都是做飯，事件都是電話響了。" },
    ],
  },
  practice: [
    {
      id: "grammar-past-progressive-was", title: "說你當時正在騎腳踏車",
      prompt: "填入 `was` 或 `were`。`I ___ riding my bike.`",
      accept: [/^(?:was|i was riding my bike)$/u], model: "was",
      explanation: "主詞 `I` 在這裡搭配過去式 `was`，再加上 `riding`。", retry: "主詞是 `I`，請選這個主詞使用的過去式 `be` 動詞。",
    },
    {
      id: "grammar-past-progressive-were", title: "說兩個朋友當時正在等候",
      prompt: "哪句完整表示「他們那時正在外面等」？",
      options: [["was", "They was waiting outside.", ""], ["are", "They are waiting outside.", ""], ["were", "They were waiting outside.", ""]],
      accept: ["were"], model: "They were waiting outside.",
      explanation: "`they` 搭配 `were`，再用 `waiting` 交代那時正在做的事。", retry: "題目是過去發生的事，主詞是 `they`。找出對應的過去式 `be` 動詞。",
    },
    {
      id: "grammar-past-progressive-rang", title: "補上當時發生的事件",
      prompt: "填入 `ring` 的過去簡單式。`I was cooking when the phone ___.`",
      accept: [/^(?:rang|i was cooking when the phone rang)$/u], model: "rang",
      explanation: "做飯是持續的背景，電話響是事件，用 `ring` 的過去式 `rang`。", retry: "電話響是這句新發生的事件，請填 `ring` 的不規則過去式。",
    },
  ],
  final: {
    id: "grammar-past-progressive-rain-message", title: "回朋友下雨時你正在做什麼",
    artifact: { type: "message", title: "Message from Mia", lines: ["What were you doing when it started to rain?"] },
    prompt: "用一句英文告訴朋友，你正在等公車時開始下雨。用過去進行式交代背景，再用過去簡單式說下雨這件事。",
    accept: [new RegExp(
      String.raw`^(?:${waitingForTheBus} when ${itStartedRaining}|` +
      String.raw`while ${waitingForTheBus} ${itStartedRaining}|${itStartedRaining} while ${waitingForTheBus})$`, "u",
    )],
    model: "I was waiting for the bus when it started to rain.",
    explanation: "`was waiting` 描述當時正在等公車，`started to rain` 交代那時開始下雨。",
    retry: "先把『等公車』寫成 `was waiting`，再用過去式交代什麼事發生了。",
  },
};

const presentPerfect = {
  id: "grammar-present-perfect-experience",
  number: 20,
  title: "現在完成式入門：談去過的地方",
  scene: "和朋友聊旅行經驗",
  goal: "用 `have` 加過去分詞問旅行經驗，並用過去簡單式問具體時間。",
  minutes: 10,
  grammar: {
    context: "你想去旅行，先問朋友曾不曾去過花蓮。如果有，再問是哪時候去的。",
    examples: [
      { speaker: "你", en: "Have you ever been to Hualien?", zh: "你曾經去過花蓮嗎？" },
      { speaker: "朋友", en: "Yes, I have.", zh: "有，我去過。" },
      { speaker: "你", en: "When did you go?", zh: "你是什麼時候去的？" },
    ],
    rule: "問到現在為止有沒有某種經驗，可以用 `Have you ever` 加過去分詞。對方說有，再用 `When did …?` 問那一次的時間。",
    caption: "先問有沒有經驗，再問是哪一次",
    patterns: [
      { label: "問曾經去過嗎", form: "`Have you ever been to` + 地點", example: "Have you ever been to Hualien?", zh: "你曾去過花蓮嗎？" },
      { label: "說從未去過", form: "`I have never been to` + 地點", example: "I've never been to Hualien.", zh: "我從沒去過花蓮。" },
      { label: "追問具體時間", form: "`When did you` + 動詞原形", example: "When did you go?", zh: "你是什麼時候去的？" },
    ],
    note: "在 `have been to` 裡，`been` 是過去分詞。`ever` 是「曾經」，`never` 是「從來沒有」。",
    comparisons: [
      { title: "有沒有去過，或是什麼時候去的", lines: [["問人生經驗", "Have you ever been to Hualien?"], ["追問某一次", "When did you go?"]],
        explanation: "第一句先確認有沒有這個經驗。第二句已經知道對方去過，接著問那次的時間。" },
      { title: "用不同句型回答不同資訊", lines: [["只確認有經驗", "Yes, I've been there."], ["說具體哪一次", "I went there last summer."]],
        explanation: "`I've been there` 只說有去過。要說那次是去年夏天，可以用過去式 `went`。" },
    ],
  },
  practice: [
    {
      id: "grammar-experience-ask-hualien", title: "問朋友去過花蓮嗎",
      prompt: "選出用現在完成式問經驗的正確句子。",
      options: [["went", "Have you ever went to Hualien?", ""], ["been", "Have you ever been to Hualien?", ""], ["be", "Have you ever be to Hualien?", ""]],
      accept: ["been"], model: "Have you ever been to Hualien?",
      explanation: "`have` 後要接過去分詞，說「去過某地」可以用 `been to`。", retry: "這個問句的助動詞是 `have`，找接在它後面的過去分詞。",
    },
    {
      id: "grammar-experience-never-been", title: "說自己從沒去過花蓮",
      prompt: "請用 `never` 和 `been to` 說你從沒去過花蓮。",
      accept: [/^(?:i have|i've) never been to hualien$/u], model: "I've never been to Hualien.",
      explanation: "`I've` 是 `I have`，`never been to Hualien` 表示從沒去過花蓮。", retry: "用 `I have` 或 `I've` 開頭，接上 `never been to Hualien`。",
    },
    {
      id: "grammar-experience-when-did", title: "追問那次是什麼時候",
      prompt: "朋友說去過花蓮。用 `When did` 問『你是什麼時候去的？』。",
      accept: [/^when did you (?:go(?: there| to hualien)?|visit hualien)$/u], model: "When did you go?",
      explanation: "現在問的是已知那次旅行的時間，用 `When did`，後面用原形 `go`。", retry: "用 `When did you` 開頭，想想 `did` 後面的動詞形式。",
    },
  ],
  final: {
    id: "grammar-experience-tainan-chat", title: "問朋友去台南的經驗和時間", multiline: true,
    artifact: { type: "card", title: "Travel Chat", lines: ["Destination: Tainan", "Ask about the experience", "Follow up after a yes"] },
    prompt: "先問朋友有沒有去過台南。假設對方回答有，再問他是哪時候去的。用 `Have you` 和 `When did` 寫出兩個問題。",
    accept: [/^have you (?:ever )?(?:been to|visited) tainan(?: before)? when did you (?:go(?: there| to tainan)?|visit(?: tainan)?)$/u],
    model: "Have you ever been to Tainan? When did you go?",
    explanation: "第一句用現在完成式確認旅行經驗。第二句用過去簡單式問具體的那一次。",
    retry: "第一句用 `Have you` 問有沒有去過，第二句用 `When did` 問那次的時間。",
  },
};

export const grammarPlansAndExperiences = [adviceAndRequirements, conjunctions, gerundsAndInfinitives, pastContinuous, presentPerfect];
