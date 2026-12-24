import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  setDoc,
  where,
  writeBatch,
  type Unsubscribe,
} from 'firebase/firestore';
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
  loadTheme,
  makeMistakeKey,
  saveTheme,
  updateMistakesFromAttempt,
} from '../utils/storage';
import { evaluateSession } from '../utils/scoring';
import { buildSession } from '../utils/sessionBuilder';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
  sanitizeDocId,
  signInWithGooglePopup,
  signOutUser,
  stripUndefined,
} from '../lib/firebase';

const ACTIVE_SESSION_KEY = 'sf_sim_active_session_v1';

function loadSessionTab(): ActiveSession | null {
  try {
    const raw = sessionStorage.getItem(ACTIVE_SESSION_KEY);
    return raw ? (JSON.parse(raw) as ActiveSession) : null;
  } catch {
    return null;
  }
}

function saveSessionTab(session: ActiveSession | null): void {
  try {
    if (!session) {
      sessionStorage.removeItem(ACTIVE_SESSION_KEY);
    } else {
      sessionStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(session));
    }
  } catch {
    // Ignore storage restriction
  }
}

interface AppContextValue {
  user: User | null;
  authReady: boolean;
  authBusy: boolean;
  authError: string | null;
  authFallbackUrl: string | null;
  clearAuthError: () => void;
  signIn: () => Promise<User | null>;
  signOut: () => Promise<void>;
  exams: ExamDefinition[];
  customExams: ExamDefinition[];
  attempts: ExamAttempt[];
  mistakes: Record<string, MistakeRecord>;
  activeSession: ActiveSession | null;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  getExamById: (id: string) => ExamDefinition | undefined;
  getAttemptById: (id: string) => ExamAttempt | undefined;
  addCustomExam: (exam: ExamDefinition) => Promise<boolean>;
  removeCustomExam: (examId: string) => Promise<void>;
  startSession: (config: SessionConfig) => ActiveSession | null;
  updateActiveSession: (updater: (prev: ActiveSession) => ActiveSession) => void;
  abandonSession: () => void;
  submitActiveSession: () => Promise<ExamAttempt | null>;
  exportBackupJson: () => string;
  importBackupPayload: (payload: UserBackupPayload) => Promise<boolean>;
  clearAllProgress: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authFallbackUrl, setAuthFallbackUrl] = useState<string | null>(null);

  const [customExams, setCustomExams] = useState<ExamDefinition[]>([]);
  const [attempts, setAttempts] = useState<ExamAttempt[]>([]);
  const [pendingAttempt, setPendingAttempt] = useState<ExamAttempt | null>(null);
  const [mistakes, setMistakes] = useState<Record<string, MistakeRecord>>({});
  const [activeSession, setActiveSession] = useState<ActiveSession | null>(() => loadSessionTab());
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
    saveSessionTab(activeSession);
  }, [activeSession]);

  // Attach Firestore realtime listeners ONLY when authenticated (strictly owner-scoped)
  useEffect(() => {
    let unsubAttempts: Unsubscribe | null = null;
    let unsubMistakes: Unsubscribe | null = null;
    let unsubCustomExams: Unsubscribe | null = null;

    const cleanupSubs = () => {
      unsubAttempts?.();
      unsubMistakes?.();
      unsubCustomExams?.();
      unsubAttempts = null;
      unsubMistakes = null;
      unsubCustomExams = null;
    };

    const unsubAuth = onAuthStateChanged(auth, (currentUser) => {
      cleanupSubs();
      setUser(currentUser);
      setAuthReady(true);

      if (!currentUser) {
        setAttempts([]);
        setMistakes({});
        setCustomExams([]);
        return;
      }

      const uid = currentUser.uid;

      const attemptsQ = query(collection(db, 'attempts'), where('ownerId', '==', uid));
      unsubAttempts = onSnapshot(
        attemptsQ,
        (snap) => {
          const rows: ExamAttempt[] = [];
          snap.forEach((docSnap) => {
            const data = docSnap.data() as ExamAttempt & { ownerId?: string };
            const { ownerId: _ignored, ...attempt } = data;
            rows.push(attempt);
          });
          rows.sort(
            (a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime()
          );
          setAttempts(rows);
        },
        (err) => {
          handleFirestoreError(err, OperationType.LIST, 'attempts');
        }
      );

      const mistakesQ = query(collection(db, 'mistakes'), where('ownerId', '==', uid));
      unsubMistakes = onSnapshot(
        mistakesQ,
        (snap) => {
          const map: Record<string, MistakeRecord> = {};
          snap.forEach((docSnap) => {
            const data = docSnap.data() as MistakeRecord & { ownerId?: string };
            const { ownerId: _ignored, ...rec } = data;
            map[makeMistakeKey(rec.examId, rec.questionId)] = rec;
          });
          setMistakes(map);
        },
        (err) => {
          handleFirestoreError(err, OperationType.LIST, 'mistakes');
        }
      );

      const customQ = query(collection(db, 'customExams'), where('ownerId', '==', uid));
      unsubCustomExams = onSnapshot(
        customQ,
        (snap) => {
          const list: ExamDefinition[] = [];
          snap.forEach((docSnap) => {
            const data = docSnap.data() as ExamDefinition & { ownerId?: string };
            const { ownerId: _ignored, ...exam } = data;
            list.push({ ...exam, isCustom: true });
          });
          setCustomExams(list);
        },
        (err) => {
          handleFirestoreError(err, OperationType.LIST, 'customExams');
        }
      );
    });

    return () => {
      cleanupSubs();
      unsubAuth();
    };
  }, []);

  const clearAuthError = () => {
    setAuthError(null);
    setAuthFallbackUrl(null);
  };

  const signIn = async (): Promise<User | null> => {
    setAuthBusy(true);
    setAuthError(null);
    setAuthFallbackUrl(null);
    try {
      const res = await signInWithGooglePopup();
      if (res.errorMessage) setAuthError(res.errorMessage);
      if (res.fallbackUrl) setAuthFallbackUrl(res.fallbackUrl);
      return res.user;
    } finally {
      setAuthBusy(false);
    }
  };

  const ensureSignedInUser = async (): Promise<User | null> => {
    if (auth.currentUser) return auth.currentUser;
    return signIn();
  };

  const signOut = async () => {
    setPendingAttempt(null);
    await signOutUser();
  };

  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  const getExamById = (id: string) => exams.find((e) => e.id === id);

  const getAttemptById = (id: string) => {
    const found = attempts.find((a) => a.id === id);
    if (found) return found;
    if (pendingAttempt && pendingAttempt.id === id) return pendingAttempt;
    return undefined;
  };

  const persistAttemptAndMistakes = async (
    uid: string,
    attempt: ExamAttempt,
    nextMistakes: Record<string, MistakeRecord>
  ) => {
    const attemptPath = `attempts/${attempt.id}`;
    try {
      await setDoc(
        doc(db, 'attempts', attempt.id),
        stripUndefined({
          ...attempt,
          ownerId: uid,
        })
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, attemptPath);
    }

    const batch = writeBatch(db);
    let ops = 0;
    for (const snap of attempt.questionSnapshots) {
      const key = makeMistakeKey(attempt.examId, snap.questionId);
      const rec = nextMistakes[key];
      if (!rec) continue;
      const docId = `${sanitizeDocId(uid)}_${sanitizeDocId(rec.examId)}__${sanitizeDocId(rec.questionId)}`;
      batch.set(
        doc(db, 'mistakes', docId),
        stripUndefined({
          ...rec,
          ownerId: uid,
        })
      );
      ops++;
    }
    if (ops > 0) {
      try {
        await batch.commit();
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, 'mistakes');
      }
    }
  };

  const addCustomExam = async (exam: ExamDefinition): Promise<boolean> => {
    const currentUser = await ensureSignedInUser();
    if (!currentUser) return false;
    const docId = `${sanitizeDocId(currentUser.uid)}_${sanitizeDocId(exam.id)}`;
    const payload = stripUndefined({
      ...exam,
      isCustom: true,
      ownerId: currentUser.uid,
    });
    try {
      await setDoc(doc(db, 'customExams', docId), payload);
      return true;
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `customExams/${docId}`);
    }
  };

  const removeCustomExam = async (examId: string): Promise<void> => {
    const currentUser = auth.currentUser;
    if (!currentUser) return;
    const docId = `${sanitizeDocId(currentUser.uid)}_${sanitizeDocId(examId)}`;
    try {
      await deleteDoc(doc(db, 'customExams', docId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `customExams/${docId}`);
    }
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

  const submitActiveSession = async (): Promise<ExamAttempt | null> => {
    if (!activeSession) return null;
    const exam = getExamById(activeSession.examId);
    if (!exam) return null;

    const attempt = evaluateSession(exam, activeSession);
    // Keep result visible immediately for navigation even if sign-in completes right after
    setPendingAttempt(attempt);

    const currentUser = await ensureSignedInUser();
    if (currentUser) {
      const updatedMistakes = updateMistakesFromAttempt(mistakes, attempt);
      await persistAttemptAndMistakes(currentUser.uid, attempt, updatedMistakes);
    }

    setActiveSession(null);
    return attempt;
  };

  const exportBackupJson = () => {
    return JSON.stringify(buildBackupPayload(attempts, mistakes, customExams, theme), null, 2);
  };

  const importBackupPayload = async (payload: UserBackupPayload): Promise<boolean> => {
    const currentUser = await ensureSignedInUser();
    if (!currentUser) return false;
    const uid = currentUser.uid;

    try {
      for (const att of payload.attempts) {
        const docId = sanitizeDocId(att.id);
        await setDoc(
          doc(db, 'attempts', docId),
          stripUndefined({ ...att, id: docId, ownerId: uid })
        );
      }

      const mistakeValues = Object.values(payload.mistakes);
      if (mistakeValues.length > 0) {
        const batch = writeBatch(db);
        for (const rec of mistakeValues) {
          const docId = `${sanitizeDocId(uid)}_${sanitizeDocId(rec.examId)}__${sanitizeDocId(rec.questionId)}`;
          batch.set(doc(db, 'mistakes', docId), stripUndefined({ ...rec, ownerId: uid }));
        }
        await batch.commit();
      }

      for (const ex of payload.customExams) {
        const docId = `${sanitizeDocId(uid)}_${sanitizeDocId(ex.id)}`;
        await setDoc(
          doc(db, 'customExams', docId),
          stripUndefined({ ...ex, isCustom: true, ownerId: uid })
        );
      }
      setTheme(payload.theme);
      return true;
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'backupImport');
    }
  };

  const clearAllProgress = async (): Promise<void> => {
    const currentUser = auth.currentUser;
    setPendingAttempt(null);
    setActiveSession(null);
    if (!currentUser) return;

    try {
      for (const att of attempts) {
        await deleteDoc(doc(db, 'attempts', sanitizeDocId(att.id)));
      }
      for (const rec of Object.values(mistakes)) {
        const docId = `${sanitizeDocId(currentUser.uid)}_${sanitizeDocId(rec.examId)}__${sanitizeDocId(rec.questionId)}`;
        await deleteDoc(doc(db, 'mistakes', docId));
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, 'clearAllProgress');
    }
  };

  return (
    <AppContext.Provider
      value={{
        user,
        authReady,
        authBusy,
        authError,
        authFallbackUrl,
        clearAuthError,
        signIn,
        signOut,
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
