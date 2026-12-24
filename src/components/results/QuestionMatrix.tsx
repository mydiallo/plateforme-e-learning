import type { QuestionOutcome, QuestionSnapshot } from '../../types/exam';

interface QuestionMatrixProps {
  snapshots: QuestionSnapshot[];
  onSelectQuestion: (questionId: string) => void;
}

const OUTCOME_STYLE: Record<QuestionOutcome, { bg: string; fg: string; label: string }> = {
  correct_sure: { bg: '#2E8445', fg: '#FFFFFF', label: 'Correcte (sûr)' },
  false_success: { bg: '#6D28D9', fg: '#FFFFFF', label: 'Fausse réussite (Hésitant / Au hasard)' },
  incorrect: { bg: '#BA0517', fg: '#FFFFFF', label: 'Erreur' },
  unanswered: { bg: '#CBD5E1', fg: '#334155', label: 'Non répondue' },
};

export function QuestionMatrix({ snapshots, onSelectQuestion }: QuestionMatrixProps) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-1.5">
        {snapshots.map((snap, idx) => {
          const style = OUTCOME_STYLE[snap.outcome];
          return (
            <button
              key={snap.questionId}
              type="button"
              onClick={() => onSelectQuestion(snap.questionId)}
              title={`Q${idx + 1} — ${snap.domainName} · ${style.label}${snap.isUnscoredPilot ? ' (Pilote)' : ''}`}
              className="relative flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg font-mono-tabular text-[11px] font-bold transition-transform hover:scale-105 cursor-pointer"
              style={{
                backgroundColor: style.bg,
                color: style.fg,
                border: snap.isUnscoredPilot ? '2px dashed #032D60' : 'none',
              }}
            >
              {idx + 1}
              {snap.isUnscoredPilot && (
                <span
                  className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full text-[8px] font-extrabold"
                  style={{ backgroundColor: '#032D60', color: '#FFFFFF' }}
                >
                  P
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px]" style={{ color: '#475569' }}>
        {(['correct_sure', 'incorrect', 'false_success', 'unanswered'] as QuestionOutcome[]).map((k) => (
          <span key={k} className="inline-flex items-center gap-1.5">
            <span
              className="h-3 w-3 rounded"
              style={{ backgroundColor: OUTCOME_STYLE[k].bg }}
            />
            {OUTCOME_STYLE[k].label}
          </span>
        ))}
        <span className="inline-flex items-center gap-1.5">
          <span
            className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full text-[8px] font-bold"
            style={{ backgroundColor: '#032D60', color: '#FFFFFF' }}
          >
            P
          </span>
          Pilote (non notée)
        </span>
      </div>
    </div>
  );
}
