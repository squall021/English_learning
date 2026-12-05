export const cafeOrder = {
  id: "cafe-order",
  number: 3,
  title: "在咖啡店點餐",
  scene: "咖啡店櫃檯",
  goal: "看菜單點一杯飲料，選尺寸，並告訴店員要內用或外帶。",
  task: "你第一次到這家咖啡店。看一下菜單，向店員點一杯拿鐵，回答店員的尺寸與內用外帶問題。練習最後會換一張菜單讓你再點一次。",
  artifact: {
    type: "menu",
    title: "Corner Café",
    sizes: ["Medium", "Large"],
    rows: [["Latte", "$100", "$120"], ["Black coffee", "$70", "$90"], ["Hot tea", "$65", "$80"]],
  },
  dialogue: {
    tip: "第一次先聽，留意店員問的兩個問題。",
    speakers: ["店員", "客人"],
    lines: [
      [0, "Hi! What can I get for you?", "你好！想點什麼呢？"],
      [1, "I'd like a latte, please.", "我想要一杯拿鐵，謝謝。"],
      [0, "What size would you like?", "你想要什麼尺寸？"],
      [1, "Medium, please.", "中杯，謝謝。"],
      [0, "For here or to go?", "內用還是外帶？"],
      [1, "To go, please.", "外帶，謝謝。"],
    ],
  },
  drillPrompt: "先跟讀拿鐵的點法，再換成熱茶。最後練習用同樣的簡短方式回答尺寸或內用。",
  drills: [
    { en: "I'd like a latte, please.", zh: "我想要一杯拿鐵，謝謝。", note: "點餐時用 `I'd like` 加上品項。" },
    { en: "I'd like a hot tea, please.", zh: "我想要一杯熱茶，謝謝。" },
    { en: "Large, please.", zh: "大杯，謝謝。" },
    { en: "For here, please.", zh: "內用，謝謝。" },
  ],
  practice: [
    {
      id: "cafe-size",
      title: "選擇尺寸",
      en: "What size would you like?",
      prompt: "你要中杯。用英文回答店員。",
      accept: [/^(?:please )?(?:(?:i would like|i will have|i will take|(?:can|could|may) i (?:please )?(?:have|get)|make it) )?(?:a |the )?medium(?: (?:one|size|latte|is fine|works for me))?(?: please| thanks| thank you)?$/u],
      model: "Medium, please.",
      explanation: "店員問的是尺寸。回答 `medium` 就能表達你要中杯。",
      retry: "想想「中杯」的英文，可以只說尺寸，再加上 `please`。",
    },
    {
      id: "cafe-service",
      title: "回答內用或外帶",
      en: "For here or to go?",
      prompt: "你要外帶。用英文回答店員。",
      accept: [/^(?:please )?(?:(?:i will take it|i would like it|i will have it|make it|it is) )?(?:to go|to take away|(?:for )?(?:takeaway|takeout|take out|take away))(?: please| thanks| thank you)?$/u],
      model: "To go, please.",
      explanation: "`to go` 就是外帶。也可以回答 `takeaway` 或 `takeout`。",
      retry: "店員在問你要在哪裡喝。用英文表達「外帶」再試一次。",
    },
  ],
  final: {
    id: "cafe-new-menu",
    title: "換一家店點餐",
    prompt: "用這張新菜單點一杯大杯冰茶，選擇外帶。用英文寫下品項、尺寸和外帶方式，可以分成兩句。",
    artifact: {
      type: "menu",
      title: "Daylight Café",
      sizes: ["Medium", "Large"],
      rows: [["Iced tea", "$65", "$80"], ["Hot chocolate", "$95", "$115"], ["Orange juice", "$85", "$105"]],
    },
    accept: [
      new RegExp(
        String.raw`^(?:(?:hi|hello) )?(?:please )?(?:(?:i would like(?: to order)?|i will have|i will take|(?:can|could|may) i (?:please )?(?:have|get|order)) )?` +
        String.raw`(?:(?:a |one )?large iced tea|(?:an |one )?iced tea (?:a )?large)(?: please| thanks| thank you)? ` +
        String.raw`(?:(?:i will take it|i would like it|make it|it is) )?(?:to go|to take away|(?:for )?(?:takeaway|takeout|take out|take away))(?: please| thanks| thank you)?$`,
        "u",
      ),
    ],
    model: "I'd like a large iced tea to go, please.",
    explanation: "`a large iced tea` 交代品項和尺寸，`to go` 交代外帶。這裡用的是前面點拿鐵的同一句型。",
    retry: "訂單需要三項資訊。看看新菜單上的冰茶和大杯，再加上外帶的說法。",
  },
};
