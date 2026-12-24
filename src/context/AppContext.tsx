import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { BUILT_IN_EXAMS } from '../data/exams';
import type {
  ActiveSession,
  ExamAttempt,
  ExamDefinition,
  MistakeRecord,
  SessionConfig,
  UserBackupPayload,
} from '../types/exam';
import {
  buildBackupPayload,
  loadActiveSession,
  loadAttempts,
  loadCustomExams,
  loadMistakes,
  loadTheme,
  saveActiveSession,
  saveAttempts,
  saveCustomExams,
  saveMistakes,
  saveTheme,
  updateMistakesFromAttempt,
} from '../utils/storage';
import { evaluateSession } from '../utils/scoring';
import { buildSession } from '../utils/sessionBuilder';

interface AppContextValue {
  exams: ExamDefinition[];
  customExams: ExamDefinition[];
  attempts: ExamAttempt[];
  mistakes: Record<string, MistakeRecord>;
  activeSession: ActiveSession | null;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  getExamById: (id: string) => ExamDefinition | undefined;
  getAttemptById: (id: string) => ExamAttempt | undefined;
  addCustomExam: (exam: ExamDefinition) => void;
  removeCustomExam: (examId: string) => void;
  startSession: (config: SessionConfig) => ActiveSession | null;
  updateActiveSession: (updater: (prev: ActiveSession) => ActiveSession) => void;
  abandonSession: () => void;
  submitActiveSession: () => ExamAttempt | null;
  exportBackupJson: () => string;
  importBackupPayload: (payload: UserBackupPayload) => void;
  clearAllProgress: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [customExams, setCustomExams] = useState<ExamDefinition[]>(() => loadCustomExams());
  const [attempts, setAttempts] = useState<ExamAttempt[]>(() => loadAttempts());
  const [mistakes, setMistakes] = useState<Record<string, MistakeRecord>>(() => loadMistakes());
  const [activeSession, setActiveSession] = useState<ActiveSession | null>(() => loadActiveSession());
  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadTheme());

  const exams = useMemo(() => [...BUILT_IN_EXAMS, ...customExams], [customExams]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    saveAttempts(attempts);
  }, [attempts]);

  useEffect(() => {
    saveMistakes(mistakes);
  }, [mistakes]);

  useEffect(() => {
    saveCustomExams(customExams);
  }, [customExams]);

  useEffect(() => {
    saveActiveSession(activeSession);
  }, [activeSession]);

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  const getExamById = (id: string) => exams.find((e) => e.id === id);
  const getAttemptById = (id: string) => attempts.find((a) => a.id === id);

  const addCustomExam = (exam: ExamDefinition) => {
    setCustomExams((prev) => {
      const filtered = prev.filter((e) => e.id !== exam.id);
      return [...filtered, { ...exam, isCustom: true }];
    });
  };

  const removeCustomExam = (examId: string) => {
    setCustomExams((prev) => prev.filter((e) => e.id !== examId));
  };

  const startSession = (config: SessionConfig): ActiveSession | null => {
    const exam = getExamById(config.examId);
    if (!exam) return null;
    const session = buildSession(exam, config, mistakes);
    setActiveSession(session);
    return session;
  };

  const updateActiveSession = (updater: (prev: ActiveSession) => ActiveSession) => {
    setActiveSession((prev) => (prev ? updater(prev) : null));
  };

  const abandonSession = () => {
    setActiveSession(null);
  };

  const submitActiveSession = (): ExamAttempt | null => {
    if (!activeSession) return null;
    const exam = getExamById(activeSession.examId);
    if (!exam) return null;
    const attempt = evaluateSession(exam, activeSession);
    setAttempts((prev) => [attempt, ...prev]);
    setMistakes((prev) => updateMistakesFromAttempt(prev, attempt));
    setActiveSession(null);
    return attempt;
  };

  const exportBackupJson = () => {
    return JSON.stringify(buildBackupPayload(attempts, mistakes, customExams, theme), null, 2);
  };

  const importBackupPayload = (payload: UserBackupPayload) => {
    setAttempts(payload.attempts);
    setMistakes(payload.mistakes);
    setCustomExams(payload.customExams);
    setTheme(payload.theme);
  };

  const clearAllProgress = () => {
    setAttempts([]);
    setMistakes({});
    setActiveSession(null);
  };

  return (
    <AppContext.Provider
      value={{
        exams,
        customExams,
        attempts,
        mistakes,
        activeSession,
        theme,
        toggleTheme,
        getExamById,
        getAttemptById,
        addCustomExam,
        removeCustomExam,
        startSession,
        updateActiveSession,
        abandonSession,
        submitActiveSession,
        exportBackupJson,
        importBackupPayload,
        clearAllProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
