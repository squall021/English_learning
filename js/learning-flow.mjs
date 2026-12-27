import { lessons } from "../courses/index.mjs";
import { learningRoutes } from "./learning-guide.mjs";
import { questionsFor } from "./progress.mjs";

export function guideSteps(key, lesson) {
  const steps = Object.hasOwn(learningRoutes, key) ? learningRoutes[key].steps : [];
  const index = steps.findIndex(([id]) => id === lesson.id);
  return index < 0 ? [] : steps.slice(index).map(([id]) => lessons.find(l => l.id === id));
}

export function firstPending(lesson, progress) {
  return questionsFor(lesson).findIndex(q => !progress[lesson.id]?.includes(q.id));
}

export function resumeTarget(progress, recent, route) {
  const pending = lesson => firstPending(lesson, progress) !== -1;
  const underway = lesson => progress[lesson.id]?.length && pending(lesson);
  if (!lessons.some(pending)) return { lesson: recent ?? lessons[0], allDone: true };
  if (!recent) return { lesson: lessons.find(underway) };
  const steps = guideSteps(route, recent);
  if (pending(recent)) return { lesson: recent, route: steps.length ? route : undefined };
  const guided = steps.slice(1).find(pending);
  if (guided) return { lesson: guided, route };

  // 先接同一系列後面的課，再回到已開始或略過的課。
  const group = lessons.filter(l => l.path === recent.path);
  const lesson = group.find(l => l.number > recent.number && pending(l))
    ?? group.find(underway) ?? group.find(pending) ?? lessons.find(underway);
  return { lesson };
}
