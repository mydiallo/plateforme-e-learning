import { ArrowLeft, ArrowRight, CheckCircle2, Pause } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ExamHeader } from '../components/exam/ExamHeader';
import { QuestionView } from '../components/exam/QuestionView';
import { QuestionPalette } from '../components/exam/QuestionPalette';
import { SubmitReviewModal } from '../components/exam/SubmitReviewModal';
import type { ConfidenceLevel } from '../types/exam';

export function ExamSimulatorPage() {
  const { examId } = useParams<{ examId: string }>();
  const navigate = useNavigate();
  const {
    activeSession,
    getExamById,
    updateActiveSession,
    abandonSession,
    submitActiveSession,
  } = useApp();

  const [paletteOpenMobile, setPaletteOpenMobile] = useState(false);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);

  const exam = examId ? getExamById(examId) : undefined;
  const sessionMatches = Boolean(activeSession && exam && activeSession.examId === exam.id);

  // Countdown + per-question time tracking
  useEffect(() => {
    if (!sessionMatches || !activeSession || activeSession.paused || submitModalOpen) return;

    const timer = window.setInterval(() => {
      updateActiveSession((prev) => {
        if (prev.paused) return prev;
        const currentQId = prev.questionIds[prev.currentIndex];
        const prevAnswer = prev.answers[currentQId];
        const nextRemaining = Math.max(0, prev.remainingSeconds - 1);

        return {
          ...prev,
          remainingSeconds: nextRemaining,
          answers: currentQId
            ? {
                ...prev.answers,
                [currentQId]: {
                  ...prevAnswer,
                  timeSpentSec: (prevAnswer?.timeSpentSec ?? 0) + 1,
                },
              }
            : prev.answers,
        };
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [sessionMatches, activeSession?.paused, submitModalOpen, updateActiveSession]);

  // Auto-submit when countdown reaches 0
  useEffect(() => {
    if (sessionMatches && activeSession && activeSession.remainingSeconds === 0) {
      void (async () => {
        const attempt = await submitActiveSession();
        if (attempt) {
          navigate(`/results/${attempt.id}`, { replace: true });
        }
      })();
    }
  }, [sessionMatches, activeSession?.remainingSeconds, submitActiveSession, navigate]);

  const currentQuestion =
    sessionMatches && activeSession && exam
      ? exam.questions.find((q) => q.id === activeSession.questionIds[activeSession.currentIndex])
      : undefined;

  const handleSelectOption = useCallback(
    (optionId: string) => {
      if (!activeSession || !currentQuestion) return;
      updateActiveSession((prev) => {
        const ans = prev.answers[currentQuestion.id];
        if (!ans) return prev;
        if (prev.config.mode === 'practice' && ans.checkedInPractice) return prev;

        let nextSelected: string[];
        if (currentQuestion.type === 'multiple') {
          if (ans.selectedOptionIds.includes(optionId)) {
            nextSelected = ans.selectedOptionIds.filter((id) => id !== optionId);
          } else {
            nextSelected = [...ans.selectedOptionIds, optionId];
          }
        } else {
          nextSelected = [optionId];
        }

        // Selecting an option un-eliminates it automatically
        const nextEliminated = ans.eliminatedOptionIds.filter((id) => id !== optionId);

        return {
          ...prev,
          answers: {
            ...prev.answers,
            [currentQuestion.id]: {
              ...ans,
              selectedOptionIds: nextSelected,
              eliminatedOptionIds: nextEliminated,
            },
          },
        };
      });
    },
    [activeSession, currentQuestion, updateActiveSession]
  );

  const handleToggleEliminate = useCallback(
    (optionId: string) => {
      if (!activeSession || !currentQuestion) return;
      updateActiveSession((prev) => {
        const ans = prev.answers[currentQuestion.id];
        if (!ans) return prev;
        const already = ans.eliminatedOptionIds.includes(optionId);
        return {
          ...prev,
          answers: {
            ...prev.answers,
            [currentQuestion.id]: {
              ...ans,
              eliminatedOptionIds: already
                ? ans.eliminatedOptionIds.filter((id) => id !== optionId)
                : [...ans.eliminatedOptionIds, optionId],
            },
          },
        };
      });
    },
    [activeSession, currentQuestion, updateActiveSession]
  );

  const handleToggleFlag = useCallback(() => {
    if (!activeSession || !currentQuestion) return;
    updateActiveSession((prev) => {
      const ans = prev.answers[currentQuestion.id];
      if (!ans) return prev;
      return {
        ...prev,
        answers: {
          ...prev.answers,
          [currentQuestion.id]: { ...ans, flagged: !ans.flagged },
        },
      };
    });
  }, [activeSession, currentQuestion, updateActiveSession]);

  const handleSetConfidence = useCallback(
    (level: ConfidenceLevel) => {
      if (!activeSession || !currentQuestion) return;
      updateActiveSession((prev) => {
        const ans = prev.answers[currentQuestion.id];
        if (!ans) return prev;
        return {
          ...prev,
          answers: {
            ...prev.answers,
            [currentQuestion.id]: {
              ...ans,
              confidence: ans.confidence === level ? undefined : level,
            },
          },
        };
      });
    },
    [activeSession, currentQuestion, updateActiveSession]
  );

  const handleCheckPractice = useCallback(() => {
    if (!activeSession || !currentQuestion) return;
    updateActiveSession((prev) => {
      const ans = prev.answers[currentQuestion.id];
      if (!ans) return prev;
      return {
        ...prev,
        answers: {
          ...prev.answers,
          [currentQuestion.id]: { ...ans, checkedInPractice: true },
        },
      };
    });
  }, [activeSession, currentQuestion, updateActiveSession]);

  const jumpTo = useCallback(
    (index: number) => {
      updateActiveSession((prev) => ({
        ...prev,
        currentIndex: Math.max(0, Math.min(prev.questionIds.length - 1, index)),
      }));
    },
    [updateActiveSession]
  );

  // Keyboard shortcuts: 1-4 select, F flag, Left/Right navigate
  useEffect(() => {
    if (!sessionMatches || !activeSession || !currentQuestion || submitModalOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        jumpTo(activeSession.currentIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        jumpTo(activeSession.currentIndex - 1);
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        handleToggleFlag();
      } else if (['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        const order = activeSession.optionOrderMap[currentQuestion.id] || [];
        const optId = order[idx];
        if (optId) {
          e.preventDefault();
          handleSelectOption(optId);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sessionMatches, activeSession, currentQuestion, submitModalOpen, jumpTo, handleToggleFlag, handleSelectOption]);

  if (!exam || !sessionMatches || !activeSession || !currentQuestion) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center space-y-4">
        <h1 className="text-xl font-bold text-[#032D60] dark:text-white">
          Aucune session active pour cette certification
        </h1>
        <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
          Configurez d’abord une session pour lancer le simulateur d’examen.
        </p>
        <div className="flex justify-center gap-3">
          {exam && (
            <Link
              to={`/exam/${exam.id}/setup`}
              className="rounded-xl bg-[#0176D3] px-4 py-2 text-sm font-semibold text-white"
            >
              Configurer une session
            </Link>
          )}
          <Link
            to="/"
            className="rounded-xl border border-[#CBD5E1] px-4 py-2 text-sm font-semibold text-[#334155] dark:text-white"
          >
            Catalogue
          </Link>
        </div>
      </main>
    );
  }

  const domain = exam.domains.find((d) => d.id === currentQuestion.domainId);
  const answerState = activeSession.answers[currentQuestion.id];
  const optionOrder = activeSession.optionOrderMap[currentQuestion.id] || currentQuestion.options.map((o) => o.id);
  const isFirst = activeSession.currentIndex === 0;
  const isLast = activeSession.currentIndex === activeSession.questionIds.length - 1;

  const handleExit = () => {
    if (window.confirm('Quitter cette session en cours ? Votre progression sera abandonnée.')) {
      abandonSession();
      navigate(`/exam/${exam.id}/setup`);
    }
  };

  const handleConfirmSubmit = async () => {
    setSubmitModalOpen(false);
    const attempt = await submitActiveSession();
    if (attempt) {
      navigate(`/results/${attempt.id}`, { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1220] flex flex-col">
      <ExamHeader
        examTitle={exam.title}
        shortCode={exam.shortCode}
        mode={activeSession.config.mode}
        language={activeSession.config.language}
        currentIndex={activeSession.currentIndex}
        totalQuestions={activeSession.questionIds.length}
        remainingSeconds={activeSession.remainingSeconds}
        paused={activeSession.paused}
        onTogglePause={() => updateActiveSession((prev) => ({ ...prev, paused: !prev.paused }))}
        onOpenPaletteMobile={() => setPaletteOpenMobile(true)}
        onExit={handleExit}
        onOpenSubmit={() => setSubmitModalOpen(true)}
      />

      {/* Pause banner */}
      {activeSession.paused && (
        <div className="bg-[#DD7A01]/15 border-b border-[#DD7A01]/30 py-2.5 text-center text-xs font-semibold text-[#92400E] dark:text-[#FDE68A] flex items-center justify-center gap-2">
          <Pause className="h-4 w-4" />
          Session en pause — le chronomètre est suspendu.
          <button
            type="button"
            onClick={() => updateActiveSession((prev) => ({ ...prev, paused: false }))}
            className="ml-2 underline font-bold cursor-pointer"
          >
            Reprendre
          </button>
        </div>
      )}

      <main className="mx-auto flex w-full max-w-[1440px] flex-1 gap-6 px-3 py-5 sm:px-5 sm:py-6">
        <div className="flex-1 min-w-0 space-y-5">
          <QuestionView
            exam={exam}
            question={currentQuestion}
            domain={domain}
            questionNumber={activeSession.currentIndex + 1}
            totalQuestions={activeSession.questionIds.length}
            optionOrder={optionOrder}
            answerState={answerState}
            mode={activeSession.config.mode}
            language={activeSession.config.language}
            showDomainBadgeInMock={activeSession.config.showDomainBadgeInMock}
            onSelectOption={handleSelectOption}
            onToggleEliminate={handleToggleEliminate}
            onToggleFlag={handleToggleFlag}
            onSetConfidence={handleSetConfidence}
            onCheckPractice={handleCheckPractice}
          />

          {/* Bottom navigation controls */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={isFirst}
              onClick={() => jumpTo(activeSession.currentIndex - 1)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#111B2E] px-4 py-2.5 text-sm font-semibold text-[#334155] dark:text-[#CBD5E1] hover:bg-[#F1F5F9] disabled:opacity-40 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              Précédent
            </button>

            <div className="flex items-center gap-2">
              {!isLast ? (
                <button
                  type="button"
                  onClick={() => jumpTo(activeSession.currentIndex + 1)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0176D3] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#014486] transition-colors cursor-pointer"
                >
                  Suivant
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setSubmitModalOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2E8445] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#236935] transition-colors cursor-pointer"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Soumettre l’examen
                </button>
              )}
            </div>
          </div>
        </div>

        <QuestionPalette
          questionIds={activeSession.questionIds}
          answers={activeSession.answers}
          currentIndex={activeSession.currentIndex}
          onJump={jumpTo}
          onOpenSubmit={() => setSubmitModalOpen(true)}
          isMobileOpen={paletteOpenMobile}
          onCloseMobile={() => setPaletteOpenMobile(false)}
        />
      </main>

      <SubmitReviewModal
        isOpen={submitModalOpen}
        questionIds={activeSession.questionIds}
        answers={activeSession.answers}
        onJump={jumpTo}
        onClose={() => setSubmitModalOpen(false)}
        onConfirmSubmit={handleConfirmSubmit}
      />
    </div>
  );
}
