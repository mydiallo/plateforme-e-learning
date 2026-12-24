import { AlertTriangle, CheckCircle2, Flag, HelpCircle, X } from 'lucide-react';
import type { QuestionAnswerState } from '../../types/exam';

interface SubmitReviewModalProps {
  isOpen: boolean;
  questionIds: string[];
  answers: Record<string, QuestionAnswerState>;
  onJump: (index: number) => void;
  onClose: () => void;
  onConfirmSubmit: () => void;
}

export function SubmitReviewModal({
  isOpen,
  questionIds,
  answers,
  onJump,
  onClose,
  onConfirmSubmit,
}: SubmitReviewModalProps) {
  if (!isOpen) return null;

  const unansweredIndices: number[] = [];
  const flaggedIndices: number[] = [];
  let answeredCount = 0;

  questionIds.forEach((id, idx) => {
    const state = answers[id];
    const hasAnswer = (state?.selectedOptionIds?.length ?? 0) > 0;
    if (hasAnswer) answeredCount++;
    else unansweredIndices.push(idx);
    if (state?.flagged) flaggedIndices.push(idx);
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#032D60]/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#E2E8F0] dark:border-[#26354D] bg-white dark:bg-[#111B2E] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] dark:border-[#26354D] px-6 py-4">
          <h2 className="text-lg font-bold text-[#032D60] dark:text-white">
            Récapitulatif avant soumission finale
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F1F5F9] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-[#0176D3]/10 border border-[#0176D3]/20 p-3.5">
              <CheckCircle2 className="mx-auto h-5 w-5 text-[#0176D3]" />
              <div className="mt-1 font-mono-tabular text-2xl font-bold text-[#032D60] dark:text-white">
                {answeredCount}
              </div>
              <div className="text-xs text-[#475569] dark:text-[#CBD5E1]">Répondues</div>
            </div>

            <div className="rounded-xl bg-[#BA0517]/10 border border-[#BA0517]/20 p-3.5">
              <HelpCircle className="mx-auto h-5 w-5 text-[#BA0517]" />
              <div className="mt-1 font-mono-tabular text-2xl font-bold text-[#BA0517] dark:text-[#FCA5A5]">
                {unansweredIndices.length}
              </div>
              <div className="text-xs text-[#475569] dark:text-[#CBD5E1]">Vides</div>
            </div>

            <div className="rounded-xl bg-[#DD7A01]/10 border border-[#DD7A01]/25 p-3.5">
              <Flag className="mx-auto h-5 w-5 text-[#DD7A01]" />
              <div className="mt-1 font-mono-tabular text-2xl font-bold text-[#B45309] dark:text-[#FBBF24]">
                {flaggedIndices.length}
              </div>
              <div className="text-xs text-[#475569] dark:text-[#CBD5E1]">Marquées</div>
            </div>
          </div>

          {unansweredIndices.length > 0 && (
            <div className="rounded-xl border border-[#BA0517]/25 bg-[#BA0517]/5 p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#8B000E] dark:text-[#FCA5A5]">
                <AlertTriangle className="h-4 w-4" />
                Questions non répondues (cliquez pour y revenir) :
              </div>
              <div className="flex flex-wrap gap-1.5">
                {unansweredIndices.map((idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      onJump(idx);
                      onClose();
                    }}
                    className="font-mono-tabular rounded-lg border border-[#BA0517]/30 bg-white dark:bg-[#1A2740] px-2.5 py-1 text-xs font-bold text-[#BA0517] dark:text-[#FCA5A5] hover:bg-[#BA0517] hover:text-white cursor-pointer"
                  >
                    Q{idx + 1}
                  </button>
                ))}
              </div>
            </div>
          )}

          {flaggedIndices.length > 0 && (
            <div className="rounded-xl border border-[#DD7A01]/30 bg-[#DD7A01]/5 p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-[#B45309] dark:text-[#FBBF24]">
                <Flag className="h-4 w-4 fill-current" />
                Questions marquées pour révision :
              </div>
              <div className="flex flex-wrap gap-1.5">
                {flaggedIndices.map((idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      onJump(idx);
                      onClose();
                    }}
                    className="font-mono-tabular rounded-lg border border-[#DD7A01]/40 bg-white dark:bg-[#1A2740] px-2.5 py-1 text-xs font-bold text-[#B45309] dark:text-[#FBBF24] hover:bg-[#DD7A01] hover:text-white cursor-pointer"
                  >
                    Q{idx + 1}
                  </button>
                ))}
              </div>
            </div>
          )}

          {unansweredIndices.length === 0 && flaggedIndices.length === 0 && (
            <div className="rounded-xl bg-[#2E8445]/10 border border-[#2E8445]/25 p-3.5 text-sm text-[#1E5631] dark:text-[#A7F3D0] font-medium">
              Toutes les questions ont une réponse et aucune n’est marquée. Vous pouvez soumettre sereinement !
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#E2E8F0] dark:border-[#26354D] bg-[#F8FAFC] dark:bg-[#0B1220] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#111B2E] px-4 py-2 text-sm font-medium text-[#334155] dark:text-[#CBD5E1] hover:bg-[#F1F5F9] cursor-pointer"
          >
            Revenir à l’examen
          </button>
          <button
            type="button"
            onClick={onConfirmSubmit}
            className="rounded-xl bg-[#2E8445] px-5 py-2 text-sm font-bold text-white hover:bg-[#236935] transition-colors cursor-pointer"
          >
            Confirmer et voir le rapport visuel
          </button>
        </div>
      </div>
    </div>
  );
}
