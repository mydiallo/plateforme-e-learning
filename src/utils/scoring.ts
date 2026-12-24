import type {
  ActiveSession,
  DomainResult,
  DomainStatus,
  ExamAttempt,
  ExamDefinition,
  ExamQuestion,
  PriorityResourceRecommendation,
  QuestionOutcome,
  QuestionSnapshot,
  StudyResource,
} from '../types/exam';
import { resolveQuestionResource } from '../data/exams';

export function isAnswerCorrect(question: ExamQuestion, selectedIds: string[]): boolean {
  if (selectedIds.length === 0) return false;
  const expected = new Set(question.correctOptionIds);
  const actual = new Set(selectedIds);
  if (expected.size !== actual.size) return false;
  for (const id of expected) {
    if (!actual.has(id)) return false;
  }
  return true;
}

export function classifyDomainStatus(scorePercent: number): DomainStatus {
  if (scorePercent >= 75) return 'strong';
  if (scorePercent >= 65) return 'consolidate';
  return 'critical';
}

export function computeQuestionOutcome(
  isCorrect: boolean,
  selectedIds: string[],
  confidence?: 'sure' | 'hesitant' | 'guess'
): QuestionOutcome {
  if (selectedIds.length === 0) return 'unanswered';
  if (!isCorrect) return 'incorrect';
  if (confidence === 'hesitant' || confidence === 'guess') return 'false_success';
  return 'correct_sure';
}

export function evaluateSession(
  exam: ExamDefinition,
  session: ActiveSession
): ExamAttempt {
  const qMap = new Map(exam.questions.map((q) => [q.id, q]));
  const dMap = new Map(exam.domains.map((d) => [d.id, d]));

  const snapshots: QuestionSnapshot[] = [];

  for (const qId of session.questionIds) {
    const q = qMap.get(qId);
    if (!q) continue;
    const ans = session.answers[qId];
    const selectedIds = ans?.selectedOptionIds ?? [];
    const correct = isAnswerCorrect(q, selectedIds);
    const outcome = computeQuestionOutcome(correct, selectedIds, ans?.confidence);
    const domain = dMap.get(q.domainId);

    snapshots.push({
      questionId: q.id,
      domainId: q.domainId,
      domainName: domain?.name ?? q.domainId,
      objective: q.objective,
      type: q.type,
      selectCount: q.selectCount,
      isUnscoredPilot: Boolean(q.isUnscoredPilot),
      selectedOptionIds: selectedIds,
      correctOptionIds: q.correctOptionIds,
      isCorrect: correct,
      outcome,
      flagged: Boolean(ans?.flagged),
      confidence: ans?.confidence,
      timeSpentSec: Math.round(ans?.timeSpentSec ?? 0),
    });
  }

  const scoredSnapshots = snapshots.filter((s) => !s.isUnscoredPilot);
  const effectiveScored = scoredSnapshots.length > 0 ? scoredSnapshots : snapshots;
  const unscoredTotal = snapshots.filter((s) => s.isUnscoredPilot).length;

  const scoredTotal = effectiveScored.length;
  const scoredCorrect = effectiveScored.filter((s) => s.isCorrect).length;
  const scorePercent = scoredTotal > 0 ? Math.round((scoredCorrect / scoredTotal) * 100) : 0;
  const passed = scorePercent >= exam.passingScorePercent;

  const falseSuccessCount = effectiveScored.filter((s) => s.outcome === 'false_success').length;
  const unansweredCount = effectiveScored.filter((s) => s.outcome === 'unanswered').length;
  const flaggedCount = snapshots.filter((s) => s.flagged).length;

  const domainResults: DomainResult[] = exam.domains
    .map((domain) => {
      const items = effectiveScored.filter((s) => s.domainId === domain.id);
      if (items.length === 0) return null;
      const correctCount = items.filter((s) => s.isCorrect).length;
      const totalCount = items.length;
      const dScore = Math.round((correctCount / totalCount) * 100);
      const errorRate = 1 - correctCount / totalCount;
      const weightedImpact = Number((domain.weightPercent * errorRate).toFixed(1));
      const dFalseSuccess = items.filter((s) => s.outcome === 'false_success').length;

      return {
        domainId: domain.id,
        domainName: domain.name,
        shortName: domain.shortName,
        weightPercent: domain.weightPercent,
        correctCount,
        totalCount,
        scorePercent: dScore,
        errorRate,
        weightedImpact,
        status: classifyDomainStatus(dScore),
        falseSuccessCount: dFalseSuccess,
      } satisfies DomainResult;
    })
    .filter((d): d is DomainResult => d !== null);

  // Build top 3 priority official resources from highest weighted-impact domains
  const sortedDomainsByImpact = [...domainResults].sort((a, b) => {
    if (b.weightedImpact !== a.weightedImpact) return b.weightedImpact - a.weightedImpact;
    return a.scorePercent - b.scorePercent;
  });

  const priorityResources: PriorityResourceRecommendation[] = [];
  const seenUrls = new Set<string>();

  // First try resources specifically linked to missed questions in highest-impact domains
  for (const domRes of sortedDomainsByImpact) {
    if (priorityResources.length >= 3) break;
    const missedInDomain = effectiveScored.filter(
      (s) => s.domainId === domRes.domainId && !s.isCorrect
    );
    const candidates: StudyResource[] = [];

    for (const m of missedInDomain) {
      const q = qMap.get(m.questionId);
      if (!q) continue;
      const resolved = resolveQuestionResource(exam, q);
      candidates.push(resolved.resource);
    }

    // Fallback to domain resources if all were answered right or not enough missed links
    const domainObj = dMap.get(domRes.domainId);
    if (domainObj) {
      candidates.push(...domainObj.resources);
    }

    for (const res of candidates) {
      if (priorityResources.length >= 3) break;
      if (seenUrls.has(res.url)) continue;
      seenUrls.add(res.url);
      priorityResources.push({
        resource: res,
        domainId: domRes.domainId,
        domainName: domRes.domainName,
        domainScorePercent: domRes.scorePercent,
        weightedImpact: domRes.weightedImpact,
      });
      // One resource per top domain first so recommendations are diverse
      break;
    }
  }

  // Fill up to 3 if needed from remaining domain resources
  if (priorityResources.length < 3) {
    for (const domRes of sortedDomainsByImpact) {
      const domainObj = dMap.get(domRes.domainId);
      if (!domainObj) continue;
      for (const res of domainObj.resources) {
        if (priorityResources.length >= 3) break;
        if (seenUrls.has(res.url)) continue;
        seenUrls.add(res.url);
        priorityResources.push({
          resource: res,
          domainId: domRes.domainId,
          domainName: domRes.domainName,
          domainScorePercent: domRes.scorePercent,
          weightedImpact: domRes.weightedImpact,
        });
      }
    }
  }

  const durationUsedSeconds = Math.max(
    1,
    Math.min(
      session.totalDurationSeconds,
      session.totalDurationSeconds - session.remainingSeconds
    )
  );

  return {
    id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    examId: exam.id,
    examTitle: exam.title,
    examShortCode: exam.shortCode,
    mode: session.config.mode,
    language: session.config.language,
    startedAt: session.startedAt,
    completedAt: new Date().toISOString(),
    durationUsedSeconds,
    durationAllowedSeconds: session.totalDurationSeconds,
    passingScorePercent: exam.passingScorePercent,
    scoredTotal,
    scoredCorrect,
    unscoredTotal,
    scorePercent,
    passed,
    falseSuccessCount,
    unansweredCount,
    flaggedCount,
    domainResults,
    questionSnapshots: snapshots,
    priorityResources,
  };
}

export function getExamReadiness(
  exam: ExamDefinition,
  attempts: ExamAttempt[]
): {
  label: string;
  level: 'ready' | 'almost' | 'progress' | 'new';
  bestScore: number | null;
  attemptsCount: number;
  lastPassed: boolean | null;
} {
  const relevant = attempts
    .filter((a) => a.examId === exam.id)
    .sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime());

  if (relevant.length === 0) {
    return { label: 'À démarrer', level: 'new', bestScore: null, attemptsCount: 0, lastPassed: null };
  }

  const bestScore = Math.max(...relevant.map((a) => a.scorePercent));
  const recent = relevant.slice(0, 3);
  const passCountRecent = recent.filter((a) => a.scorePercent >= exam.passingScorePercent).length;
  const last = relevant[0];

  if (passCountRecent >= 2 || (bestScore >= exam.passingScorePercent + 10 && last.passed)) {
    return {
      label: "Prêt pour l'examen",
      level: 'ready',
      bestScore,
      attemptsCount: relevant.length,
      lastPassed: last.passed,
    };
  }
  if (last.passed || bestScore >= exam.passingScorePercent - 5) {
    return {
      label: 'Presque prêt',
      level: 'almost',
      bestScore,
      attemptsCount: relevant.length,
      lastPassed: last.passed,
    };
  }
  return {
    label: 'En préparation',
    level: 'progress',
    bestScore,
    attemptsCount: relevant.length,
    lastPassed: last.passed,
  };
}

export function getWeakDomainScores(
  examId: string,
  attempts: ExamAttempt[]
): Record<string, number> {
  const relevant = attempts.filter((a) => a.examId === examId);
  const totals: Record<string, { correct: number; total: number }> = {};

  for (const att of relevant) {
    for (const d of att.domainResults) {
      const prev = totals[d.domainId] ?? { correct: 0, total: 0 };
      totals[d.domainId] = {
        correct: prev.correct + d.correctCount,
        total: prev.total + d.totalCount,
      };
    }
  }

  const scores: Record<string, number> = {};
  for (const [domainId, agg] of Object.entries(totals)) {
    if (agg.total > 0) {
      scores[domainId] = Math.round((agg.correct / agg.total) * 100);
    }
  }
  return scores;
}

export function formatDuration(totalSeconds: number): string {
  const sec = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}
