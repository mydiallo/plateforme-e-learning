import { Flag, X } from 'lucide-react';
import { useState } from 'react';
import type { QuestionAnswerState } from '../../types/exam';

type PaletteFilter = 'all' | 'unanswered' | 'flagged';

interface QuestionPaletteProps {
  questionIds: string[];
  answers: Record<string, QuestionAnswerState>;
  currentIndex: number;
  onJump: (index: number) => void;
  onOpenSubmit: () => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

export function QuestionPalette({
  questionIds,
  answers,
  currentIndex,
  onJump,
  onOpenSubmit,
  isMobileOpen,
  onCloseMobile,
}: QuestionPaletteProps) {
  const [filter, setFilter] = useState<PaletteFilter>('all');

  const answeredCount = questionIds.filter(
    (id) => (answers[id]?.selectedOptionIds?.length ?? 0) > 0
  ).length;
  const flaggedCount = questionIds.filter((id) => answers[id]?.flagged).length;
  const unansweredCount = questionIds.length - answeredCount;

  const visibleEntries = questionIds
    .map((id, index) => ({ id, index, state: answers[id] }))
    .filter((item) => {
      const answered = (item.state?.selectedOptionIds?.length ?? 0) > 0;
      if (filter === 'unanswered') return !answered;
      if (filter === 'flagged') return Boolean(item.state?.flagged);
      return true;
    });

  const panelContent = (
    <div className="flex h-full flex-col rounded-2xl border border-[#E2E8F0] dark:border-[#26354D] bg-white dark:bg-[#111B2E] shadow-sm overflow-hidden">
      <div className="flex items-center justify-between border-b border-[#E2E8F0] dark:border-[#26354D] px-4 py-3">
        <div>
          <h3 className="text-sm font-bold text-[#032D60] dark:text-white">
            Palette de navigation
          </h3>
          <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8] font-mono-tabular">
            {answeredCount}/{questionIds.length} répondues · {flaggedCount} marquées
          </p>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          className="rounded-lg p-1 text-[#64748B] hover:bg-[#F1F5F9] lg:hidden cursor-pointer"
          aria-label="Fermer la palette"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-3 gap-1 border-b border-[#E2E8F0] dark:border-[#26354D] bg-[#F8FAFC] dark:bg-[#0B1220] p-2">
        {(
          [
            { key: 'all', label: `Toutes (${questionIds.length})` },
            { key: 'unanswered', label: `Vides (${unansweredCount})` },
            { key: 'flagged', label: `Flag (${flaggedCount})` },
          ] as { key: PaletteFilter; label: string }[]
        ).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`rounded-lg py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
              filter === tab.key
                ? 'bg-[#0176D3] text-white'
                : 'text-[#475569] dark:text-[#94A3B8] hover:bg-[#E2E8F0]/60 dark:hover:bg-[#1A2740]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-y-auto p-3.5">
        {visibleEntries.length === 0 ? (
          <p className="py-6 text-center text-xs text-[#64748B] dark:text-[#94A3B8]">
            Aucune question dans ce filtre.
          </p>
        ) : (
          <div className="grid grid-cols-5 gap-2">
            {visibleEntries.map(({ id, index, state }) => {
              const isCurrent = index === currentIndex;
              const isAnswered = (state?.selectedOptionIds?.length ?? 0) > 0;
              const isFlagged = Boolean(state?.flagged);

              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    onJump(index);
                    onCloseMobile();
                  }}
                  className={`relative flex h-10 items-center justify-center rounded-lg border font-mono-tabular text-xs font-bold transition-all cursor-pointer ${
                    isCurrent
                      ? 'ring-2 ring-[#032D60] dark:ring-[#60A5FA] ring-offset-1 dark:ring-offset-[#111B2E]'
                      : ''
                  } ${
                    isAnswered
                      ? 'border-[#0176D3] bg-[#0176D3] text-white hover:bg-[#014486]'
                      : 'border-[#CBD5E1] dark:border-[#334155] bg-[#F1F5F9] dark:bg-[#1A2740] text-[#334155] dark:text-[#CBD5E1] hover:border-[#0176D3]'
                  }`}
                >
                  {index + 1}
                  {isFlagged && (
                    <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#DD7A01] text-white shadow-xs">
                      <Flag className="h-2.5 w-2.5 fill-current" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Legend + Submit */}
      <div className="border-t border-[#E2E8F0] dark:border-[#26354D] p-3.5 space-y-3 bg-[#F8FAFC] dark:bg-[#0B1220]">
        <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-[11px] text-[#475569] dark:text-[#94A3B8]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded bg-[#F1F5F9] border border-[#CBD5E1]" /> Non répondue
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded bg-[#0176D3]" /> Répondue
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-[#DD7A01]" /> Marquée
          </span>
        </div>

        <button
          type="button"
          onClick={onOpenSubmit}
          className="w-full rounded-xl bg-[#2E8445] py-2.5 text-sm font-bold text-white hover:bg-[#236935] transition-colors cursor-pointer"
        >
          Soumettre l’examen
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:block lg:w-72 xl:w-80 shrink-0 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)]">
        {panelContent}
      </aside>

      {/* Mobile drawer */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#032D60]/60 backdrop-blur-xs lg:hidden">
          <div className="h-full w-[88vw] max-w-sm p-3">{panelContent}</div>
        </div>
      )}
    </>
  );
}
