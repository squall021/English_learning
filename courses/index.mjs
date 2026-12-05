import { cafeOrder } from "./cafe-order.mjs";
import { otherConversations } from "./conversations.mjs";
import { phonics } from "./phonics.mjs";

export const paths = {
  conversation: {
    title: "生活會話",
    description: "從自我介紹到改時間，每堂課練習完成一件生活小事。",
    lessons: [...otherConversations, cafeOrder].sort((first, second) => first.number - second.number),
  },
  phonics: {
    title: "發音與拼讀",
    description: "練習把字母和聲音連起來，再聽出單字哪一拍最重。",
    lessons: phonics,
  },
};

export const lessons = Object.entries(paths).flatMap(([path, group]) =>
  group.lessons.map((lesson) => ({ ...lesson, path })),
);
