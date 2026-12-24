import type {
  ActiveSession,
  ExamDefinition,
  ExamQuestion,
  MistakeRecord,
  QuestionAnswerState,
  SessionConfig,
} from '../types/exam';
import { makeMistakeKey } from './storage';

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function getActiveMistakeIdsForExam(
  examId: string,
  mistakes: Record<string, MistakeRecord>
): string[] {
  return Object.values(mistakes)
    .filter((m) => m.examId === examId && !m.mastered)
    .map((m) => m.questionId);
}

export function buildSession(
  exam: ExamDefinition,
  config: SessionConfig,
  mistakes: Record<string, MistakeRecord>
): ActiveSession {
  let pool: ExamQuestion[] = [];

  if (config.specificQuestionIds && config.specificQuestionIds.length > 0) {
    const idSet = new Set(config.specificQuestionIds);
    pool = exam.questions.filter((q) => idSet.has(q.id));
  } else if (config.mode === 'mock') {
    const scoredPool = exam.questions.filter((q) => !q.isUnscoredPilot);
    const pilotPool = config.includeUnscoredPilots
      ? exam.questions.filter((q) => q.isUnscoredPilot)
      : [];

    // Respect domain weights naturally from pool
    const pickedScored: ExamQuestion[] = [];
    for (const domain of exam.domains) {
      const domQuestions = scoredPool.filter((q) => q.domainId === domain.id);
      pickedScored.push(...(config.shuffleQuestions ? shuffleArray(domQuestions) : domQuestions));
    }

    const orderedScored = config.shuffleQuestions ? shuffleArray(pickedScored) : pickedScored;
    const orderedPilots = config.shuffleQuestions ? shuffleArray(pilotPool) : pilotPool;
    pool = [...orderedScored, ...orderedPilots];
    if (config.shuffleQuestions) {
      pool = shuffleArray(pool);
    }
  } else {
    // Practice or Targeted mode
    const allowedDomains =
      config.selectedDomainIds.length > 0
        ? new Set(config.selectedDomainIds)
        : new Set(exam.domains.map((d) => d.id));

    pool = exam.questions.filter((q) => {
      if (!allowedDomains.has(q.domainId)) return false;
      if (!config.includeUnscoredPilots && q.isUnscoredPilot) return false;
      return true;
    });

    if (config.mistakesOnly) {
      pool = pool.filter((q) => {
        const key = makeMistakeKey(exam.id, q.id);
        const rec = mistakes[key];
        return Boolean(rec && !rec.mastered);
      });
    }

    if (config.shuffleQuestions) {
      pool = shuffleArray(pool);
    }

    if (config.questionLimit !== 'all' && typeof config.questionLimit === 'number') {
      pool = pool.slice(0, config.questionLimit);
    }
  }

  // Ensure non-empty fallback
  if (pool.length === 0) {
    pool = exam.questions.filter((q) => !q.isUnscoredPilot).slice(0, 10);
  }

  const questionIds = pool.map((q) => q.id);
  const optionOrderMap: Record<string, string[]> = {};
  const answers: Record<string, QuestionAnswerState> = {};

  for (const q of pool) {
    const ids = q.options.map((o) => o.id);
    optionOrderMap[q.id] = config.shuffleOptions ? shuffleArray(ids) : ids;
    answers[q.id] = {
      questionId: q.id,
      selectedOptionIds: [],
      eliminatedOptionIds: [],
      flagged: false,
      timeSpentSec: 0,
      checkedInPractice: false,
    };
  }

  // Calculate proportional duration: full official duration for full mock, else ~1m45s per question
  const scoredReferenceCount = exam.scoredQuestionCount || exam.questions.length || 1;
  const perQuestionSec = Math.round((exam.durationMinutes * 60) / scoredReferenceCount);
  const totalDurationSeconds =
    config.mode === 'mock' && pool.length >= Math.min(scoredReferenceCount, exam.questions.filter((q) => !q.isUnscoredPilot).length)
      ? exam.durationMinutes * 60
      : Math.max(300, pool.length * Math.max(90, perQuestionSec));

  return {
    id: `sess-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    examId: exam.id,
    config,
    questionIds,
    optionOrderMap,
    answers,
    currentIndex: 0,
    remainingSeconds: totalDurationSeconds,
    totalDurationSeconds,
    startedAt: new Date().toISOString(),
    paused: false,
  };
}
