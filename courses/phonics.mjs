const letterSounds = {
  id: "letter-sounds",
  number: 1,
  title: "字母音",
  scene: "整理活動用品",
  goal: "從單字開頭聽出三個子音，用字母找對物品標籤。",
  minutes: 5,
  task: "社團活動前，你在幫忙分裝用品。聽出單字第一個聲音，再按標籤的第一個字母找到物品。這課先練 `m`、`s` 和 `b`。",
  artifact: { type: "card", title: "Supply Labels", lines: ["M — Map", "S — Sticker", "B — Bag"] },
  dialogue: {
    tip: "先聽整個單字，再留意它開頭的聲音。",
    speakers: ["示範"],
    lines: [
      [0, "m /m/ · map", "地圖。雙唇輕閉，讓聲音從鼻腔發出。", "Map."],
      [0, "s /s/ · sun", "太陽。嘴前留一道細縫，讓氣流通過。", "Sun."],
      [0, "b /b/ · bag", "袋子。雙唇先閉合，再放開。", "Bag."],
    ],
  },
  drillPrompt: "先跟讀，再試著只說出單字的第一個聲音。念 `bag` 時，開頭的 `b` 不加母音。",
  drills: [
    { en: "map", zh: "地圖", note: "開頭是 `/m/`。字母名稱是 `em`。" },
    { en: "sticker", zh: "貼紙", note: "開頭是 `/s/`。字母名稱是 `ess`。" },
    { en: "bag", zh: "袋子", note: "開頭是 `/b/`。字母名稱是 `bee`。" },
  ],
  practice: [
    {
      id: "letters-bus", title: "辨認第一個音", listen: { text: "Bus.", label: "聽一個交通工具的單字。" },
      prompt: "哪個字母對應到它的第一個音？",
      options: [["m", "m", ""], ["b", "b", ""], ["s", "s", ""]], accept: ["b"], model: "b · bus",
      explanation: "`bus` 開頭是 `/b/`，和 `bag` 的第一個音相同。",
      retry: "比較 `bag`、`map`、`sticker` 開頭的聲音，再聽一次。",
    },
  ],
  final: {
    id: "letters-markers", title: "找出麥克筆的標籤",
    artifact: { type: "card", title: "Storage Boxes", lines: ["B — Badges", "M — Markers", "S — Stickers"] },
    listen: { text: "Markers.", label: "聽組員要拿的物品。" }, prompt: "組員要找麥克筆。根據開頭的音和標籤，選出要拿哪個盒子。",
    options: [["s", "S — Stickers", ""], ["m", "M — Markers", ""], ["b", "B — Badges", ""]], accept: ["m"], model: "M — Markers",
    explanation: "`markers` 開頭是 `/m/`，所以找 `M` 的盒子。",
    retry: "只聽第一個聲音，想想哪個字母會發出那個音。",
  },
};

const shortVowels = {
  id: "short-vowels",
  number: 2,
  title: "短母音",
  scene: "挑選店裡的標籤",
  goal: "比較五個常見短母音，靠中間的母音分辨相似單字。",
  minutes: 7,
  task: "幫忙整理插圖商品的英語標籤。先聽五個短單字，再分辨一對只差中間母音的字。這裡示範美式發音。",
  dialogue: {
    tip: "把注意力放在單字中間的聲音。",
    speakers: ["示範"],
    lines: [
      [0, "a /æ/ · cat", "貓。比較張開嘴巴的短母音。", "Cat."],
      [0, "e /ɛ/ · bed", "床。嘴巴比念 `cat` 時稍微收一些。", "Bed."],
      [0, "i /ɪ/ · sit", "坐下。嘴巴稍微打開，舌頭自然放鬆。", "Sit."],
      [0, "o /ɑ/ · hot", "熱的。美式示範裡嘴巴張開，舌頭位置偏後。", "Hot."],
      [0, "u /ʌ/ · cup", "杯子。舌頭放在較中央的位置。", "Cup."],
    ],
  },
  drillPrompt: "每組只換中間的母音。先把兩個字各讀一次，再連著比較它們。",
  drills: [
    { en: "cat · cut", zh: "貓、切。比較 `/æ/` 和 `/ʌ/`。", spoken: "Cat. Cut." },
    { en: "bed · bad", zh: "床、糟糕的。比較 `/ɛ/` 和 `/æ/`。", spoken: "Bed. Bad." },
    { en: "sit · set", zh: "坐下、放置。比較 `/ɪ/` 和 `/ɛ/`。", spoken: "Sit. Set." },
    { en: "hot · hut", zh: "熱的、小屋。比較 `/ɑ/` 和 `/ʌ/`。", spoken: "Hot. Hut." },
  ],
  practice: [
    {
      id: "vowels-bed", title: "辨認中間的聲音", listen: { text: "Bed.", label: "聽店員說出一個單字。" },
      prompt: "店員說的是哪個單字？",
      options: [["bad", "bad", "糟糕的"], ["bed", "bed", "床"]], accept: ["bed"], model: "bed",
      explanation: "`bed` 的母音是 `/ɛ/`，和 `bad` 的 `/æ/` 不同。",
      retry: "比較前面的 `bed` 和 `bad`，再聽一次中間的母音。",
    },
  ],
  final: {
    id: "vowels-cap", title: "給帽子貼上標籤",
    artifact: { type: "tag", title: "Shelf Labels", lines: ["CAP", "CUP"] },
    listen: { text: "Cap.", label: "聽店員要找的商品。" }, prompt: "店員要找帽子。選出正確的英文標籤。",
    options: [["cup", "CUP", ""], ["cap", "CAP", ""]], accept: ["cap"], model: "CAP",
    explanation: "`cap` 是帽子，中間的 `/æ/` 和 `cat` 相同。",
    retry: "留意單字中間的聲音。可以回去跟讀 `cat` 和 `cut` 作比較。",
  },
};

const letterGroups = {
  id: "letter-groups",
  number: 3,
  title: "常見字母組合",
  scene: "在車站找接駁車",
  goal: "聽辨 `sh`、`ch` 和 `th`，在指示牌上找出對應英文。",
  minutes: 6,
  task: "你在車站要找接駁車。先練幾個常見的字母組合，再用聽到的單字找對指標。",
  dialogue: {
    tip: "注意兩個字母搭在一起時的聲音。",
    speakers: ["示範"],
    lines: [
      [0, "sh /ʃ/ · shop", "商店。把氣流持續送出。", "Shop."],
      [0, "ch /tʃ/ · chip", "洋芋片。先短暫擋住氣流，再送出。", "Chip."],
      [0, "th /θ/ · thin", "薄的。舌尖輕靠牙齒，讓氣流穿過。", "Thin."],
      [0, "th /ð/ · this", "這個。舌頭位置類似，聲帶會振動。", "This."],
    ],
  },
  drillPrompt: "先比較 `ship` 和 `chip` 的開頭，再練習 `th` 的兩個常見讀音。",
  drills: [
    { en: "ship · chip", zh: "船、洋芋片。比較 `/ʃ/` 和 `/tʃ/`。", spoken: "Ship. Chip." },
    { en: "thin · this", zh: "薄的、這個。比較 `/θ/` 和 `/ð/`。", spoken: "Thin. This." },
    { en: "shop · chair", zh: "商店、椅子。留意 `sh` 和 `ch`。", spoken: "Shop. Chair." },
  ],
  practice: [
    {
      id: "groups-chip", title: "分辨相似的開頭音", listen: { text: "Chip.", label: "聽一個單字。" },
      prompt: "哪一組字母是這個單字的開頭？",
      options: [["sh", "sh", ""], ["th", "th", ""], ["ch", "ch", ""]], accept: ["ch"], model: "ch · chip",
      explanation: "`chip` 開頭是 `/tʃ/`，拼成 `ch`。",
      retry: "比較 `ship` 和 `chip`，留意聲音開始時有沒有短暫擋住氣流。",
    },
  ],
  final: {
    id: "groups-shuttle", title: "找對接駁車指標",
    artifact: { type: "station", title: "Station Signs", lines: ["A — Shuttle", "B — Check-in", "C — Theater"] },
    listen: { text: "Shuttle.", label: "聽站務人員說出的單字。" }, prompt: "從指示牌選出接駁車的方向。",
    options: [["a", "A — Shuttle", ""], ["b", "B — Check-in", ""], ["c", "C — Theater", ""]], accept: ["a"], model: "A — Shuttle",
    explanation: "`shuttle` 開頭是 `/ʃ/`，拼成 `sh`。沿著 A 的方向找接駁車。",
    retry: "留意音檔開頭，和 `shop`、`chair`、`thin` 的第一個音比較看看。",
  },
};

const wordStress = {
  id: "word-stress",
  number: 4,
  title: "單字重音",
  scene: "在旅遊服務台問車票",
  goal: "聽出雙音節單字中較重的一拍，並照著節奏說出關鍵字。",
  minutes: 6,
  task: "你要在旅遊服務台買車票。先練習聽出單字的重拍，再把車票這個字說給服務台人員聽。",
  dialogue: {
    tip: "原文用大寫字母標出重讀音節。先聽聲音，再展開比對。",
    speakers: ["示範"],
    lines: [
      [0, "COF-fee", "咖啡，重音在第一節。", "Coffee."],
      [0, "ho-TEL", "旅館，重音在第二節。", "Hotel."],
      [0, "WA-ter", "水，重音在第一節。", "Water."],
      [0, "a-BOUT", "關於，重音在第二節。", "About."],
    ],
  },
  drillPrompt: "每個單字拍兩下。跟讀時遇到大寫的音節就拍重一點，再說一次。",
  drills: [
    { en: "COF-fee · ho-TEL", zh: "咖啡、旅館。試著把兩個字的重拍放在不同位置。", spoken: "Coffee. Hotel." },
    { en: "WA-ter · a-BOUT", zh: "水、關於。聽聽較輕的一拍。", spoken: "Water. About." },
  ],
  practice: [
    {
      id: "stress-hotel", title: "聽出旅館的重音", listen: { text: "Hotel.", label: "聽旅館這個字。" },
      prompt: "`hotel` 哪一拍比較重？",
      options: [["first", "HO-tel", "第一節"], ["second", "ho-TEL", "第二節"]], accept: ["second"], model: "ho-TEL",
      explanation: "重音在第二節 `TEL`。跟讀時第一節可以說得輕一點。",
      retry: "再聽一次，注意哪個音節比較長、比較突出。",
    },
  ],
  final: {
    id: "stress-ticket", title: "開口買一張車票",
    listen: { text: "A ticket, please.", label: "聽一句買車票的說法。" },
    prompt: "聽出 `ticket` 的重音，選好後跟讀整句。",
    options: [["first", "TICK-et", "第一節"], ["second", "tick-ET", "第二節"]], accept: ["first"], model: "A TICK-et, please.",
    explanation: "`ticket` 的第一節是重音。把重拍留給 `TICK`，再說出整句。",
    retry: "再聽一次，把注意力放在 `ticket` 的兩拍。",
  },
};

export const phonics = [letterSounds, shortVowels, letterGroups, wordStress];
