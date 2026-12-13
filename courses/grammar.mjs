import { grammarBasics } from "./grammar-basics.mjs";
import { grammarTimeAndPlace } from "./grammar-time-and-place.mjs";
import { grammarQuestionsAndQuantity } from "./grammar-questions-quantity.mjs";
import { grammarPlansAndExperiences } from "./grammar-plans-experiences.mjs";
import { grammarUpdatesAndInstructions } from "./grammar-updates-and-instructions.mjs";
import { grammarHabitsAndDescriptions } from "./grammar-habits-and-descriptions.mjs";
import { grammarServiceAndPlans } from "./grammar-service-and-plans.mjs";

const beVerb = {
  id: "grammar-be-verb",
  number: 1,
  title: "主詞與 be 動詞",
  scene: "社團活動報到",
  goal: "用 `am`、`is`、`are` 介紹自己或他人，並開口確認對方是不是新成員。",
  minutes: 8,
  grammar: {
    context: "今天是桌遊社的第一次聚會。來自台南的安向身邊的人打招呼。",
    examples: [
      { speaker: "安", en: "Hi, I'm from Tainan. Are you new here?", zh: "嗨，我來自台南。你是新成員嗎？" },
      { speaker: "明", en: "Yes, I am. She's a new member, too.", zh: "是啊。她也是新成員。" },
    ],
    rule: "先看主詞是誰，再選 `am`、`is` 或 `are`。這些字可以和身分、狀態或來自哪裡的說法一起用。",
    caption: "主詞和 `be` 動詞的搭配",
    headings: ["主詞", "`be` 動詞", "例句"],
    patterns: [
      { label: "`I`", form: "`am`", example: "I am from Tainan.", zh: "我來自台南。" },
      { label: "`he`、`she`、`it` 或單數名詞", form: "`is`", example: "She is a new member.", zh: "她是新成員。" },
      { label: "`you`、`we`、`they` 或複數名詞", form: "`are`", example: "They are new members.", zh: "他們是新成員。" },
    ],
    note: "口語常用縮寫，例如 `I'm`（`I am`）、`she's`（`she is`）和 `they're`（`they are`）。",
    comparisons: [
      {
        title: "用 be 動詞說狀態",
        lines: [["漏掉 be 動詞", "I tired."], ["完整說法", "I'm tired."]],
        explanation: "中文可以直接說「我很累」。英文的 `tired` 是形容詞，放在 `I am` 後面。",
      },
      {
        title: "把直述句變成問句",
        lines: [["直述句", "You are new here."], ["問句", "Are you new here?"]],
        explanation: "問對方是不是新成員時，把 `are` 移到 `you` 前面。肯定短答可以說 `Yes, I am.`。",
      },
    ],
  },
  practice: [
    {
      id: "grammar-be-am",
      title: "介紹自己來自哪裡",
      prompt: "填入空格中的英文單字。`I ___ from Tainan.`",
      accept: [/^(?:am|i am from tainan)$/u],
      model: "am",
      explanation: "主詞是 `I`，搭配 `am`。整句是 `I am from Tainan.`。",
      retry: "先看句首的主詞 `I`，再從 `am`、`is`、`are` 找出對應的字。",
    },
    {
      id: "grammar-be-is-are",
      title: "向別人介紹新成員",
      prompt: "一位新成員是 `Mia`，另外兩位是她的朋友。選出兩句都完整的介紹。",
      options: [
        ["are-is", "Mia are new. Her friends is new, too.", ""],
        ["is-are", "Mia is new. Her friends are new, too.", ""],
        ["is-is", "Mia is new. Her friends is new, too.", ""],
      ],
      accept: ["is-are"],
      model: "Mia is new. Her friends are new, too.",
      explanation: "`Mia` 指一個人，用 `is`。`her friends` 是複數，用 `are`。",
      retry: "第一句的主詞只有一個人，第二句的主詞是複數。請分別選出對應的 `be` 動詞。",
    },
    {
      id: "grammar-be-question",
      title: "把介紹改成問句",
      prompt: "把 `You are a new member.` 改成「你是新成員嗎？」的英文問句。",
      accept: [/^are you (?:a new member|new here|new to (?:the|this) club)$/u],
      model: "Are you a new member?",
      explanation: "把 `are` 放在 `you` 前面，就能直接向對方確認。",
      retry: "原句是 `you are`。試著把 `are` 移到主詞 `you` 前面。",
    },
  ],
  final: {
    id: "grammar-be-photo-club",
    title: "在攝影社認識新成員",
    multiline: true,
    artifact: { type: "card", title: "Photography Club · First Meetup", lines: ["New member: Kai", "Hometown: Taichung"] },
    prompt: "你是從台中來的 `Kai`。請用英文先說自己來自台中，再問身旁的人是不是新成員。可以先打招呼或補上名字。",
    accept: [new RegExp(
      String.raw`^(?:(?:hi|hello|hey|good morning|good afternoon)(?: there)? )?(?:(?:my name(?: is|'s) kai|i am kai)(?: and)? )?` +
      String.raw`i am (?:kai |a new member )?from tai ?chung(?: city)?(?: taiwan)?(?: nice to meet you)? ` +
      String.raw`are you (?:also )?(?:new(?: here| to (?:the|this) (?:photography )?club)?|a new (?:club )?member(?: here)?)(?: too| as well)?$`,
      "u",
    )],
    model: "I'm from Taichung. Are you a new member?",
    explanation: "`I'm from Taichung.` 用 `I am` 說明你來自台中。問對方時，把 `are` 放在主詞 `you` 前面。",
    retry: "答案需要一句用 `I am` 說自己來自台中的句子，再加一句用 `Are you` 開頭的問句。",
  },
  relatedLesson: "introductions",
};

export const grammar = [
  beVerb,
  ...grammarBasics,
  ...grammarTimeAndPlace,
  ...grammarQuestionsAndQuantity,
  ...grammarPlansAndExperiences,
  ...grammarUpdatesAndInstructions,
  ...grammarHabitsAndDescriptions,
  ...grammarServiceAndPlans,
];
