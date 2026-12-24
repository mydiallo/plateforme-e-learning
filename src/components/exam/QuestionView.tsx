import {
  CheckCircle2,
  ExternalLink,
  EyeOff,
  Flag,
  HelpCircle,
  Languages,
  Lightbulb,
  PlayCircle,
  RotateCcw,
  ShieldQuestion,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import type {
  ConfidenceLevel,
  ExamDefinition,
  ExamDomain,
  ExamQuestion,
  LanguageMode,
  QuestionAnswerState,
  SessionMode,
} from '../../types/exam';
import { resolveQuestionResource } from '../../data/exams';
import { isAnswerCorrect } from '../../utils/scoring';

interface QuestionViewProps {
  exam: ExamDefinition;
  question: ExamQuestion;
  domain: ExamDomain | undefined;
  questionNumber: number;
  totalQuestions: number;
  optionOrder: string[];
  answerState: QuestionAnswerState;
  mode: SessionMode;
  language: LanguageMode;
  showDomainBadgeInMock: boolean;
  onSelectOption: (optionId: string) => void;
  onToggleEliminate: (optionId: string) => void;
  onToggleFlag: () => void;
  onSetConfidence: (level: ConfidenceLevel) => void;
  onCheckPractice: () => void;
}

export function QuestionView({
  exam,
  question,
  domain,
  questionNumber,
  totalQuestions,
  optionOrder,
  answerState,
  mode,
  language,
  showDomainBadgeInMock,
  onSelectOption,
  onToggleEliminate,
  onToggleFlag,
  onSetConfidence,
  onCheckPractice,
}: QuestionViewProps) {
  const [showFrHelp, setShowFrHelp] = useState(false);

  useEffect(() => {
    setShowFrHelp(false);
  }, [question.id]);

  const orderedOptions = optionOrder
    .map((id) => question.options.find((o) => o.id === id))
    .filter((o): o is NonNullable<typeof o> => Boolean(o));

  const isMultiple = question.type === 'multiple';
  const showDomainBadge = mode !== 'mock' || showDomainBadgeInMock;
  const isPracticeChecked = mode === 'practice' && Boolean(answerState.checkedInPractice);
  const practiceIsCorrect = isPracticeChecked
    ? isAnswerCorrect(question, answerState.selectedOptionIds)
    : false;
  const resourceInfo = resolveQuestionResource(exam, question);

  const displayPrompt = language === 'fr' ? question.promptFr : question.promptEn;

  const confidenceOptions: { value: ConfidenceLevel; label: string; activeClass: string }[] = [
    {
      value: 'sure',
      label: 'Sûr',
      activeClass: 'bg-[#2E8445]/15 text-[#2E8445] border-[#2E8445]/40 dark:text-[#6EE7B7]',
    },
    {
      value: 'hesitant',
      label: 'Hésitant',
      activeClass: 'bg-[#DD7A01]/15 text-[#B45309] border-[#DD7A01]/40 dark:text-[#FBBF24]',
    },
    {
      value: 'guess',
      label: 'Au hasard',
      activeClass: 'bg-[#6D28D9]/15 text-[#6D28D9] border-[#6D28D9]/40 dark:text-[#C4B5FD]',
    },
  ];

  return (
    <div className="rounded-2xl border border-[#E2E8F0] dark:border-[#26354D] bg-white dark:bg-[#111B2E] p-5 sm:p-7 shadow-sm">
      {/* Top meta bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2E8F0] dark:border-[#26354D]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono-tabular rounded-lg bg-[#032D60] px-2.5 py-1 text-xs font-bold text-white">
            Q{questionNumber} / {totalQuestions}
          </span>

          {showDomainBadge && domain && (
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#0176D3]/10 dark:bg-[#0176D3]/20 px-2.5 py-1 text-xs font-semibold text-[#0176D3] dark:text-[#60A5FA]">
              {domain.shortName}
              <span className="opacity-70">({domain.weightPercent}%)</span>
            </span>
          )}

          {showDomainBadge && (
            <span className="hidden sm:inline-flex rounded-lg bg-[#F1F5F9] dark:bg-[#1A2740] px-2.5 py-1 text-xs text-[#475569] dark:text-[#CBD5E1]">
              {question.objective}
            </span>
          )}

          {question.isUnscoredPilot && mode !== 'mock' && (
            <span className="inline-flex items-center gap-1 rounded-lg bg-[#6D28D9]/10 px-2 py-1 text-[11px] font-semibold text-[#6D28D9] dark:text-[#C4B5FD]">
              Pilote (non notée)
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onToggleFlag}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
            answerState.flagged
              ? 'border-[#DD7A01] bg-[#DD7A01]/15 text-[#B45309] dark:text-[#FBBF24]'
              : 'border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#1A2740] text-[#475569] dark:text-[#CBD5E1] hover:border-[#DD7A01]'
          }`}
        >
          <Flag className={`h-3.5 w-3.5 ${answerState.flagged ? 'fill-current' : ''}`} />
          {answerState.flagged ? 'Marquée à revoir' : 'Marquer (F)'}
        </button>
      </div>

      {/* Prompt */}
      <div className="mt-5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          {isMultiple ? (
            <span className="inline-flex items-center gap-2 rounded-lg bg-[#6D28D9]/10 border border-[#6D28D9]/25 px-3 py-1 text-xs font-bold text-[#6D28D9] dark:text-[#C4B5FD]">
              Choix multiples (cases à cocher) ·{' '}
              <span className="font-mono-tabular">
                {answerState.selectedOptionIds.length} / {question.selectCount} réponse(s) sélectionnée(s)
              </span>
            </span>
          ) : (
            <span className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
              Choix unique (sélectionnez 1 réponse)
            </span>
          )}

          {language === 'bilingual' && (
            <button
              type="button"
              onClick={() => setShowFrHelp((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#0176D3]/30 bg-[#0176D3]/5 px-2.5 py-1 text-xs font-semibold text-[#0176D3] dark:text-[#60A5FA] hover:bg-[#0176D3]/10 cursor-pointer"
            >
              <Languages className="h-3.5 w-3.5" />
              {showFrHelp ? 'Masquer l’aide FR' : 'Aide FR'}
            </button>
          )}
        </div>

        <p className="text-base sm:text-[17px] leading-relaxed font-medium text-[#0F172A] dark:text-[#F8FAFC]">
          {displayPrompt}
        </p>

        {language === 'bilingual' && showFrHelp && (
          <div className="mt-3 rounded-xl border border-[#0176D3]/25 bg-[#0176D3]/5 dark:bg-[#0176D3]/10 p-3.5 text-sm leading-relaxed text-[#1E3A5F] dark:text-[#DBEAFE]">
            <span className="font-semibold text-[#0176D3] dark:text-[#60A5FA] mr-1.5">FR :</span>
            {question.promptFr}
          </div>
        )}
      </div>

      {/* Options list */}
      <div className="mt-6 space-y-3" role={isMultiple ? 'group' : 'radiogroup'}>
        {orderedOptions.map((option, idx) => {
          const isSelected = answerState.selectedOptionIds.includes(option.id);
          const isEliminated = answerState.eliminatedOptionIds.includes(option.id);
          const isCorrectOption = question.correctOptionIds.includes(option.id);
          const keyNumber = idx + 1;
          const optionText = language === 'fr' ? option.textFr : option.textEn;

          let containerClass =
            'border-[#E2E8F0] dark:border-[#26354D] bg-white dark:bg-[#0B1220] hover:border-[#0176D3]/60 hover:bg-[#F8FAFC] dark:hover:bg-[#1A2740]/60';
          if (isPracticeChecked) {
            if (isCorrectOption) {
              containerClass =
                'border-[#2E8445] bg-[#2E8445]/10 dark:bg-[#2E8445]/20 ring-1 ring-[#2E8445]/30';
            } else if (isSelected && !isCorrectOption) {
              containerClass =
                'border-[#BA0517] bg-[#BA0517]/10 dark:bg-[#BA0517]/20 ring-1 ring-[#BA0517]/30';
            }
          } else if (isSelected) {
            containerClass =
              'border-[#0176D3] bg-[#0176D3]/8 dark:bg-[#0176D3]/20 ring-1 ring-[#0176D3]/40';
          }

          return (
            <div
              key={option.id}
              onContextMenu={(e) => {
                e.preventDefault();
                if (!isPracticeChecked) onToggleEliminate(option.id);
              }}
              className={`group flex items-start gap-3 rounded-xl border p-3.5 sm:p-4 transition-all ${containerClass} ${
                isEliminated ? 'opacity-55' : ''
              }`}
            >
              <button
                type="button"
                role={isMultiple ? 'checkbox' : 'radio'}
                aria-checked={isSelected}
                disabled={isPracticeChecked}
                onClick={() => onSelectOption(option.id)}
                className="flex flex-1 items-start gap-3 text-left cursor-pointer disabled:cursor-default"
              >
                {/* Radio / Checkbox indicator */}
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border-2 transition-colors ${
                    isMultiple ? 'rounded-md' : 'rounded-full'
                  } ${
                    isPracticeChecked && isCorrectOption
                      ? 'border-[#2E8445] bg-[#2E8445] text-white'
                      : isPracticeChecked && isSelected && !isCorrectOption
                      ? 'border-[#BA0517] bg-[#BA0517] text-white'
                      : isSelected
                      ? 'border-[#0176D3] bg-[#0176D3] text-white'
                      : 'border-[#94A3B8] dark:border-[#64748B]'
                  }`}
                >
                  {isSelected && !isMultiple && <span className="h-2 w-2 rounded-full bg-white" />}
                  {isSelected && isMultiple && (
                    <svg viewBox="0 0 12 10" className="h-3 w-3 stroke-white" fill="none" strokeWidth="2.2">
                      <path d="M1 5l3 3 7-7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-2">
                    <span className="font-mono-tabular text-xs font-bold text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span
                      className={`text-sm sm:text-[15px] leading-relaxed text-[#0F172A] dark:text-[#F1F5F9] ${
                        isEliminated ? 'line-through decoration-[#94A3B8] decoration-2' : ''
                      }`}
                    >
                      {optionText}
                    </span>
                  </div>

                  {language === 'bilingual' && showFrHelp && (
                    <p
                      className={`mt-1.5 pl-5 text-xs text-[#475569] dark:text-[#94A3B8] ${
                        isEliminated ? 'line-through' : ''
                      }`}
                    >
                      {option.textFr}
                    </p>
                  )}

                  {isPracticeChecked && !isCorrectOption && (option.whyWrongFr || option.whyWrongEn) && (
                    <p className="mt-2 pl-5 text-xs text-[#8B000E] dark:text-[#FECACA]">
                      <strong>Piège :</strong> {language === 'en' ? option.whyWrongEn || option.whyWrongFr : option.whyWrongFr || option.whyWrongEn}
                    </p>
                  )}
                </div>
              </button>

              {/* Strikethrough button + key hint */}
              <div className="flex flex-col items-center gap-1 shrink-0">
                {!isPracticeChecked && (
                  <button
                    type="button"
                    onClick={() => onToggleEliminate(option.id)}
                    title={isEliminated ? 'Rétablir l’option' : 'Rayer ce distracteur (clic droit)'}
                    aria-label={isEliminated ? 'Rétablir l’option' : 'Rayer ce distracteur'}
                    className={`flex h-7 w-7 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                      isEliminated
                        ? 'border-[#0176D3]/40 bg-[#0176D3]/10 text-[#0176D3]'
                        : 'border-transparent text-[#94A3B8] hover:border-[#CBD5E1] hover:bg-[#F1F5F9] dark:hover:bg-[#1A2740] hover:text-[#334155]'
                    }`}
                  >
                    {isEliminated ? <RotateCcw className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  </button>
                )}
                <span className="hidden sm:inline font-mono-tabular text-[10px] text-[#94A3B8]">
                  [{keyNumber}]
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Confidence selector + Practice check button */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#E2E8F0] dark:border-[#26354D]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
            <ShieldQuestion className="h-3.5 w-3.5" />
            Confiance :
          </span>
          {confidenceOptions.map((c) => {
            const active = answerState.confidence === c.value;
            return (
              <button
                key={c.value}
                type="button"
                onClick={() => onSetConfidence(c.value)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? c.activeClass
                    : 'border-[#E2E8F0] dark:border-[#26354D] bg-[#F8FAFC] dark:bg-[#1A2740] text-[#475569] dark:text-[#CBD5E1] hover:border-[#CBD5E1]'
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>

        {mode === 'practice' && !isPracticeChecked && (
          <button
            type="button"
            onClick={onCheckPractice}
            disabled={answerState.selectedOptionIds.length === 0}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0176D3] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-[#014486] disabled:opacity-40 cursor-pointer"
          >
            <HelpCircle className="h-4 w-4" />
            Vérifier ma réponse
          </button>
        )}
      </div>

      {/* Immediate practice feedback */}
      {isPracticeChecked && (
        <div
          className={`mt-5 rounded-xl border p-4 sm:p-5 space-y-3 ${
            practiceIsCorrect
              ? 'border-[#2E8445]/35 bg-[#2E8445]/8 dark:bg-[#2E8445]/15'
              : 'border-[#BA0517]/35 bg-[#BA0517]/8 dark:bg-[#BA0517]/15'
          }`}
        >
          <div className="flex items-center gap-2 text-sm font-bold">
            {practiceIsCorrect ? (
              <>
                <CheckCircle2 className="h-5 w-5 text-[#2E8445]" />
                <span className="text-[#1E5631] dark:text-[#6EE7B7]">Bonne réponse !</span>
              </>
            ) : (
              <>
                <XCircle className="h-5 w-5 text-[#BA0517]" />
                <span className="text-[#8B000E] dark:text-[#FCA5A5]">
                  Réponse incorrecte — Réponse(s) attendue(s) :{' '}
                  {question.correctOptionIds
                    .map((id) => {
                      const pos = orderedOptions.findIndex((o) => o.id === id);
                      return pos >= 0 ? String.fromCharCode(65 + pos) : id.toUpperCase();
                    })
                    .join(', ')}
                </span>
              </>
            )}
          </div>

          <p className="text-sm leading-relaxed text-[#0F172A] dark:text-[#F1F5F9]">
            {language === 'en' ? question.explanationEn : question.explanationFr}
          </p>

          <div className="flex items-start gap-2 rounded-lg bg-[#FEF3C7]/70 dark:bg-[#DD7A01]/15 border border-[#F59E0B]/30 p-3 text-xs text-[#78350F] dark:text-[#FDE68A]">
            <Lightbulb className="h-4 w-4 shrink-0 mt-0.5 text-[#D97706]" />
            <div>
              <strong className="font-bold">Réflexe d’examen :</strong> {question.examReflexFr}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-semibold">
            <a
              href={resourceInfo.effectiveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#0176D3] dark:text-[#60A5FA] hover:underline"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {resourceInfo.resource.title}
              <ExternalLink className="h-3 w-3" />
            </a>
            {resourceInfo.videoUrl && question.videoTimestamp && (
              <a
                href={resourceInfo.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#BA0517] dark:text-[#FCA5A5] hover:underline"
              >
                <PlayCircle className="h-3.5 w-3.5" />
                Voir à {question.videoTimestamp}
              </a>
            )}
          </div>
        </div>
      )}

      {/* Subtle shortcut hint */}
      <p className="mt-4 hidden sm:block text-[11px] text-[#94A3B8]">
        Raccourcis clavier : <kbd className="font-mono-tabular px-1 py-0.5 rounded bg-[#F1F5F9] dark:bg-[#1A2740]">1–4</kbd> sélectionner ·{' '}
        <kbd className="font-mono-tabular px-1 py-0.5 rounded bg-[#F1F5F9] dark:bg-[#1A2740]">F</kbd> marquer ·{' '}
        <kbd className="font-mono-tabular px-1 py-0.5 rounded bg-[#F1F5F9] dark:bg-[#1A2740]">← / →</kbd> naviguer · clic droit sur une option pour la rayer
      </p>
    </div>
  );
}
