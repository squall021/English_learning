const contractions = {
  "i'm": "i am", "you're": "you are", "we're": "we are", "they're": "they are",
  "i'd": "i would", "we'd": "we would", "i'll": "i will", "we'll": "we will", "that'll": "that will",
  "what's": "what is", "where's": "where is", "let's": "let us",
  "it's": "it is", "that's": "that is", "there's": "there is", "doesn't": "does not",
  "can't": "cannot", "couldn't": "could not", "won't": "will not", "don't": "do not", "didn't": "did not",
};

export function normalizeAnswer(value) {
  return value.normalize("NFKC").toLowerCase().replace(/[’‘]/gu, "'")
    .replace(/\b[\p{L}]+(?:'[\p{L}]+)+\b/gu, (word) => contractions[word] ?? word)
    .replace(/\b([ap])\s*\.\s*m\.?(?=$|[^\p{L}])/gu, "$1m")
    .replace(/[-‐‑–—]/gu, " ")
    .replace(/[^\p{L}\p{M}\p{N}'\s:]/gu, " ")
    .replace(/\s+/gu, " ")
    .trim();
}

export function answerIsCorrect(question, value) {
  if (question.options) return question.accept.includes(value);
  const normalized = normalizeAnswer(value);
  return question.accept.some((pattern) => pattern.test(normalized));
}
