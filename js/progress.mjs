export const legacyProgressKey = "english-learning:progress:v1";
export const progressKeyPrefix = "english-learning:progress:v2:";

export const questionsFor = (lesson) => [...lesson.practice, lesson.final];

function passKey(lessonId, questionId) {
  return `${progressKeyPrefix}${encodeURIComponent(lessonId)}:${encodeURIComponent(questionId)}`;
}

export function savePass(storage, lessonId, questionId) {
  storage.setItem(passKey(lessonId, questionId), "1");
}

export function readProgress(storage, lessons) {
  const snapshot = storage.getItem(legacyProgressKey);
  let legacyProgress;
  try {
    legacyProgress = JSON.parse(snapshot);
  } catch {
    // 舊紀錄的格式損壞時，仍可讀取新版的個別通過紀錄。
  }

  return Object.fromEntries(lessons.map((lesson) => {
    const legacyAnswers = legacyProgress?.[lesson.id];
    const passed = [];
    for (const { id } of questionsFor(lesson)) {
      if (storage.getItem(passKey(lesson.id, id)) === "1") {
        passed.push(id);
      } else if (Array.isArray(legacyAnswers) && legacyAnswers.includes(id)) {
        passed.push(id);
        try {
          savePass(storage, lesson.id, id);
        } catch {
          // 先顯示仍可讀取的舊進度，下次同步時再嘗試匯入。
        }
      }
    }
    return [lesson.id, passed];
  }));
}
