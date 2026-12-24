import type {
  ActiveSession,
  ExamAttempt,
  ExamDefinition,
  MistakeRecord,
  UserBackupPayload,
} from '../types/exam';

const KEYS = {
  attempts: 'sf_sim_attempts_v1',
  mistakes: 'sf_sim_mistakes_v1',
  customExams: 'sf_sim_custom_exams_v1',
  theme: 'sf_sim_theme_v1',
  activeSession: 'sf_sim_active_session_v1',
} as const;

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota / privacy mode failures cleanly
  }
}

export function loadAttempts(): ExamAttempt[] {
  return safeRead<ExamAttempt[]>(KEYS.attempts, []);
}

export function saveAttempts(attempts: ExamAttempt[]): void {
  safeWrite(KEYS.attempts, attempts);
}

export function loadMistakes(): Record<string, MistakeRecord> {
  return safeRead<Record<string, MistakeRecord>>(KEYS.mistakes, {});
}

export function saveMistakes(mistakes: Record<string, MistakeRecord>): void {
  safeWrite(KEYS.mistakes, mistakes);
}

export function loadCustomExams(): ExamDefinition[] {
  return safeRead<ExamDefinition[]>(KEYS.customExams, []);
}

export function saveCustomExams(exams: ExamDefinition[]): void {
  safeWrite(KEYS.customExams, exams);
}

export function loadTheme(): 'light' | 'dark' {
  const val = safeRead<'light' | 'dark'>(KEYS.theme, 'light');
  return val === 'dark' ? 'dark' : 'light';
}

export function saveTheme(theme: 'light' | 'dark'): void {
  safeWrite(KEYS.theme, theme);
}

export function loadActiveSession(): ActiveSession | null {
  return safeRead<ActiveSession | null>(KEYS.activeSession, null);
}

export function saveActiveSession(session: ActiveSession | null): void {
  if (!session) {
    try {
      localStorage.removeItem(KEYS.activeSession);
    } catch {
      // Ignore
    }
    return;
  }
  safeWrite(KEYS.activeSession, session);
}

export function makeMistakeKey(examId: string, questionId: string): string {
  return `${examId}::${questionId}`;
}

/**
 * Updates the smart mistake box after an attempt.
 * Rule: a question enters the mistake box when answered incorrectly or with low confidence (false success).
 * It is only marked mastered after 2 consecutive confident correct answers.
 */
export function updateMistakesFromAttempt(
  current: Record<string, MistakeRecord>,
  attempt: ExamAttempt
): Record<string, MistakeRecord> {
  const next: Record<string, MistakeRecord> = { ...current };

  for (const snap of attempt.questionSnapshots) {
    const key = makeMistakeKey(attempt.examId, snap.questionId);
    const existing = next[key];

    if (snap.outcome === 'incorrect' || snap.outcome === 'unanswered') {
      next[key] = {
        examId: attempt.examId,
        questionId: snap.questionId,
        wrongCount: (existing?.wrongCount ?? 0) + 1,
        falseSuccessCount: existing?.falseSuccessCount ?? 0,
        consecutiveCorrect: 0,
        mastered: false,
        lastAttemptAt: attempt.completedAt,
        lastOutcome: snap.outcome,
      };
    } else if (snap.outcome === 'false_success') {
      next[key] = {
        examId: attempt.examId,
        questionId: snap.questionId,
        wrongCount: existing?.wrongCount ?? 0,
        falseSuccessCount: (existing?.falseSuccessCount ?? 0) + 1,
        consecutiveCorrect: 0,
        mastered: false,
        lastAttemptAt: attempt.completedAt,
        lastOutcome: 'false_success',
      };
    } else if (snap.outcome === 'correct_sure' && existing) {
      const nextStreak = existing.consecutiveCorrect + 1;
      next[key] = {
        ...existing,
        consecutiveCorrect: nextStreak,
        mastered: nextStreak >= 2,
        lastAttemptAt: attempt.completedAt,
        lastOutcome: 'correct_sure',
      };
    }
  }

  return next;
}

export function buildBackupPayload(
  attempts: ExamAttempt[],
  mistakes: Record<string, MistakeRecord>,
  customExams: ExamDefinition[],
  theme: 'light' | 'dark'
): UserBackupPayload {
  return {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    attempts,
    mistakes,
    customExams,
    theme,
  };
}

export function validateBackupPayload(data: unknown): {
  valid: boolean;
  payload?: UserBackupPayload;
  error?: string;
} {
  if (!data || typeof data !== 'object') {
    return { valid: false, error: 'Le fichier JSON est vide ou invalide.' };
  }
  const obj = data as Partial<UserBackupPayload>;
  if (!Array.isArray(obj.attempts) || typeof obj.mistakes !== 'object' || !Array.isArray(obj.customExams)) {
    return {
      valid: false,
      error: 'Structure de sauvegarde non reconnue (champs attempts, mistakes, customExams requis).',
    };
  }
  return {
    valid: true,
    payload: {
      schemaVersion: 1,
      exportedAt: typeof obj.exportedAt === 'string' ? obj.exportedAt : new Date().toISOString(),
      attempts: obj.attempts,
      mistakes: obj.mistakes ?? {},
      customExams: obj.customExams,
      theme: obj.theme === 'dark' ? 'dark' : 'light',
    },
  };
}

export function triggerDownload(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
