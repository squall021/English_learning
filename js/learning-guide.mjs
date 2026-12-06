export const learningRoutes = {
  phonics: {
    choice: "我認得英文字母，但看到 `cat`、`cup` 還不確定怎麼念",
    audience: "認得英文字母，但看到 `cat`、`cup` 還不確定怎麼念。想先聽出字母在單字裡發什麼音。",
    steps: [
      ["letter-sounds", "聽 `map`、`sun` 和 `bag`，跟讀後找出每個單字的第一個音。"],
      ["short-vowels", "聽 `cat` 和 `cup` 的示範，跟讀並比較中間的聲音。"],
      ["introductions", "聽一段初次見面的對話，找出說話者的名字和家鄉。"],
    ],
    practice: [
      ["3 分鐘", "播放「字母音」的示範，聽 `map`、`sun`、`bag`。"],
      ["3 分鐘", "展開原文，對照 `m`、`s`、`b`，再把三個字各念一次。"],
      ["4 分鐘", "試做用品標籤題，讓聽到的第一個音和字母配成一對。"],
    ],
    catalogLabel: "自行選發音課程",
    hint: "還不熟英文字母？先認識常見的大小寫字母和字母名稱。",
    preparation: "letter-names-spelling",
  },
  grammar: {
    choice: "我看得懂 `I am Amy.`，但不太會自己造句或問問題",
    audience: "看得懂 `I am Amy.`，但想用自己的內容造句時容易卡住，也不確定怎麼把一句話變成問題。",
    steps: [
      ["grammar-be-verb", "先用 `I am from …` 說自己來自哪裡，再用 `Are you …?` 問對方是不是新成員。"],
      ["grammar-present-simple", "用 `I take …` 和 `She takes …` 說自己和家人平常怎麼通勤。"],
      ["grammar-do-does", "看單車店的告示，用英文問店家週日有沒有營業。"],
    ],
    practice: [
      ["3 分鐘", "讀社團報到的雙語例句，找出 `am`、`is`、`are` 分別跟誰搭配。"],
      ["3 分鐘", "比較 `You are new here.` 和 `Are you new here?`，看 `are` 移到哪裡。"],
      ["4 分鐘", "寫一句介紹自己來自哪裡，再問對方是不是新成員。"],
    ],
    catalogLabel: "自行選文法課程",
  },
  conversation: {
    choice: "我看得懂簡單句子，但遇到對話容易跟不上",
    audience: "看得懂簡單句子，但遇到對話容易跟不上。想先聽懂對方的問題，再試著接一句。",
    steps: [
      ["cafe-order", "看菜單點一杯飲料，練習聽懂尺寸及內用、外帶的問題，再用英文回答。"],
      ["shopping-sizes", "問一件衣服的價格和尺寸，再開口問能不能試穿。"],
      ["directions-transit", "聽出要走哪個出口、往哪邊轉，再從站牌選對公車路線。"],
    ],
    practice: [
      ["前 3 分鐘", "播放短對話，留意店員怎麼問尺寸和內用、外帶。"],
      ["接著 3 分鐘", "展開原文與繁中對照，跟讀 `I'd like a latte, please.`"],
      ["最後 4 分鐘", "把拿鐵換成冰茶，自己點一次。試著加上尺寸和外帶，說出 `I'd like a large iced tea to go, please.`"],
    ],
    catalogLabel: "自行選生活會話課程",
  },
};
