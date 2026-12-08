import { cafeOrder } from "./cafe-order.mjs";
import { otherConversations } from "./conversations.mjs";
import { listeningAndBooking } from "./conversation-listening-and-booking.mjs";
import { everydayServices } from "./conversation-everyday-services.mjs";
import { errandsAndActivities } from "./conversation-errands-and-activities.mjs";
import { phonics } from "./phonics.mjs";
import { letterNamesSpelling } from "./letter-names-spelling.mjs";
import { grammar } from "./grammar.mjs";

export const conversationTopics = {
  餐飲: ["cafe-order", "phone-reservation", "restaurant-meal"],
  交通: ["directions-transit", "ask-to-repeat", "transit-delay", "lost-and-found"],
  購物: ["shopping-sizes", "shopping-returns", "supermarket-shopping"],
  住宿: ["hotel-check-in"],
  日常與活動: ["introductions", "numbers-hours", "invitations-reschedule", "post-office-package", "activity-registration"],
};

export const paths = {
  conversation: {
    title: "生活會話",
    description: "從自我介紹、點餐和搭車，到寄包裹和報名活動，每堂課練習完成一件生活小事。",
    practiceTitle: "角色接話",
    lessons: [...otherConversations, cafeOrder, ...listeningAndBooking, ...everydayServices, ...errandsAndActivities]
      .sort((first, second) => first.number - second.number),
  },
  phonics: {
    title: "發音與拼讀",
    description: "練習字母音、字母名稱和單字重音，再用英語拼姓名。",
    practiceTitle: "辨音練習",
    lessons: [...phonics, letterNamesSpelling],
  },
  grammar: {
    title: "基礎文法",
    description: "從一個生活句子看懂文法，再把同一句型用在新的情境。",
    practiceTitle: "短練習",
    lessons: grammar,
  },
};

export const lessons = Object.entries(paths).flatMap(([path, group]) =>
  group.lessons.map((lesson) => ({ ...lesson, path })),
);
