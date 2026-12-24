export type ResourceType =
  | 'guide'
  | 'trailhead'
  | 'video'
  | 'docs'
  | 'article'
  | 'notebook';

export interface VideoChapter {
  label: string;
  timestamp: string;
}

export interface StudyResource {
  id: string;
  title: string;
  url: string;
  type: ResourceType;
  description?: string;
  chapters?: VideoChapter[];
}

export interface ExamDomain {
  id: string;
  name: string;
  shortName: string;
  weightPercent: number;
  objectives: string[];
  resources: StudyResource[];
}

export interface QuestionOption {
  id: string;
  textEn: string;
  textFr: string;
  whyWrongFr?: string;
  whyWrongEn?: string;
}

export type QuestionDifficulty = 'foundational' | 'intermediate' | 'tricky';

export interface ExamQuestion {
  id: string;
  domainId: string;
  objective: string;
  type: 'single' | 'multiple';
  selectCount: number;
  difficulty: QuestionDifficulty;
  promptEn: string;
  promptFr: string;
  options: QuestionOption[];
  correctOptionIds: string[];
  explanationFr: string;
  explanationEn: string;
  examReflexFr: string;
  resourceRefId: string;
  resourceUrlOverride?: string;
  videoTimestamp?: string;
  isUnscoredPilot?: boolean;
}

export interface ExamDefinition {
  id: string;
  title: string;
  shortCode: string;
  release: string;
  audience: string;
  descriptionFr: string;
  badgeColor: string;
  durationMinutes: number;
  passingScorePercent: number;
  scoredQuestionCount: number;
  unscoredQuestionCount: number;
  defaultOptionCount: number;
  officialGuideUrl: string;
  officialTrailUrl: string;
  notebookUrl?: string;
  globalResources: StudyResource[];
  domains: ExamDomain[];
  questions: ExamQuestion[];
  isCustom?: boolean;
}

export type SessionMode = 'mock' | 'practice' | 'targeted';
export type LanguageMode = 'en' | 'fr' | 'bilingual';
export type ConfidenceLevel = 'sure' | 'hesitant' | 'guess';

export interface SessionConfig {
  examId: string;
  mode: SessionMode;
  language: LanguageMode;
  includeUnscoredPilots: boolean;
  showDomainBadgeInMock: boolean;
  selectedDomainIds: string[];
  questionLimit: number | 'all';
  mistakesOnly: boolean;
  specificQuestionIds?: string[];
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
}

export interface QuestionAnswerState {
  questionId: string;
  selectedOptionIds: string[];
  eliminatedOptionIds: string[];
  flagged: boolean;
  confidence?: ConfidenceLevel;
  timeSpentSec: number;
  checkedInPractice?: boolean;
}

export interface ActiveSession {
  id: string;
  examId: string;
  config: SessionConfig;
  questionIds: string[];
  optionOrderMap: Record<string, string[]>;
  answers: Record<string, QuestionAnswerState>;
  currentIndex: number;
  remainingSeconds: number;
  totalDurationSeconds: number;
  startedAt: string;
  paused: boolean;
}

export type DomainStatus = 'strong' | 'consolidate' | 'critical';

export interface DomainResult {
  domainId: string;
  domainName: string;
  shortName: string;
  weightPercent: number;
  correctCount: number;
  totalCount: number;
  scorePercent: number;
  errorRate: number;
  weightedImpact: number;
  status: DomainStatus;
  falseSuccessCount: number;
}

export type QuestionOutcome =
  | 'correct_sure'
  | 'false_success'
  | 'incorrect'
  | 'unanswered';

export interface QuestionSnapshot {
  questionId: string;
  domainId: string;
  domainName: string;
  objective: string;
  type: 'single' | 'multiple';
  selectCount: number;
  isUnscoredPilot: boolean;
  selectedOptionIds: string[];
  correctOptionIds: string[];
  isCorrect: boolean;
  outcome: QuestionOutcome;
  flagged: boolean;
  confidence?: ConfidenceLevel;
  timeSpentSec: number;
}

export interface PriorityResourceRecommendation {
  resource: StudyResource;
  domainId: string;
  domainName: string;
  domainScorePercent: number;
  weightedImpact: number;
}

export interface ExamAttempt {
  id: string;
  examId: string;
  examTitle: string;
  examShortCode: string;
  mode: SessionMode;
  language: LanguageMode;
  startedAt: string;
  completedAt: string;
  durationUsedSeconds: number;
  durationAllowedSeconds: number;
  passingScorePercent: number;
  scoredTotal: number;
  scoredCorrect: number;
  unscoredTotal: number;
  scorePercent: number;
  passed: boolean;
  falseSuccessCount: number;
  unansweredCount: number;
  flaggedCount: number;
  domainResults: DomainResult[];
  questionSnapshots: QuestionSnapshot[];
  priorityResources: PriorityResourceRecommendation[];
}

export interface MistakeRecord {
  examId: string;
  questionId: string;
  wrongCount: number;
  falseSuccessCount: number;
  consecutiveCorrect: number;
  mastered: boolean;
  lastAttemptAt: string;
  lastOutcome: QuestionOutcome;
}

export interface UserBackupPayload {
  schemaVersion: 1;
  exportedAt: string;
  attempts: ExamAttempt[];
  mistakes: Record<string, MistakeRecord>;
  customExams: ExamDefinition[];
  theme: 'light' | 'dark';
}
