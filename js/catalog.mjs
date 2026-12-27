const aliases = {
  "grammar-be-verb": "be verbs 繫動詞",
  "grammar-present-simple": "簡單現在式 一般現在式 現在式 simple present present simple",
  "grammar-past-simple": "簡單過去式 一般過去式 simple past past simple",
  "grammar-present-continuous": "現在進行時 present continuous present progressive",
  "grammar-past-continuous": "過去進行時 past continuous past progressive",
  "grammar-present-perfect-experience": "現在完成時 present perfect",
  "grammar-present-perfect-for-since": "現在完成時 present perfect",
  "grammar-present-perfect-already-yet": "現在完成時 present perfect",
  "grammar-past-passive": "被動式 passive voice",
  "grammar-present-passive": "被動式 passive voice",
  "grammar-relative-clauses": "關係代名詞 形容詞子句 relative clauses",
  "grammar-first-conditional": "條件句 if 子句",
  "grammar-second-conditional": "假設語氣 if 子句",
  "grammar-time-prepositions": "時間介詞",
  "grammar-future-plans": "未來式 future tense",
};

function words(text) {
  return text.normalize("NFKC").toLowerCase().match(/[\p{Script=Han}]+|(?:(?!\p{Script=Han})[\p{L}\p{M}\p{N}])+/gu) ?? [];
}

export function buildCatalog(items) {
  return items.map(lesson => {
    const fields = [lesson.title, aliases[lesson.id], lesson.scene, lesson.goal, lesson.task, lesson.id,
      ...(lesson.grammar?.patterns.map(({ form }) => form) ?? [])];
    return { id: lesson.id, number: lesson.number, title: words(lesson.title), text: words(fields.join(" ")) };
  });
}

export function searchCatalog(catalog, query, members) {
  const input = query.normalize("NFKC").trim();
  const number = input.match(/^(?:第\s*)?(\d+)\s*(?:課|$)/u);
  const terms = words(input.slice(number?.[0].length ?? 0));
  const matches = tokens => terms.every(term => /\p{Script=Han}/u.test(term)
    ? tokens.some(token => token.includes(term)) : tokens.includes(term));
  const titles = [];
  const others = [];
  for (const item of catalog) {
    if (number && item.number !== Number(number[1])) continue;
    if (members && !members.includes(item.id)) continue;
    if (matches(item.title)) titles.push(item);
    else if (matches(item.text)) others.push(item);
  }
  return [...titles, ...others];
}
