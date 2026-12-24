import { CheckCircle2, Play, RotateCcw, ShieldAlert } from 'lucide-react';
import type { ExamDefinition, MistakeRecord } from '../../types/exam';

interface MistakeBoxPanelProps {
  records: MistakeRecord[];
  exams: ExamDefinition[];
  onReplayExamMistakes: (examId: string, questionIds: string[]) => void;
}

export function MistakeBoxPanel({ records, exams, onReplayExamMistakes }: MistakeBoxPanelProps) {
  const examMap = new Map(exams.map((e) => [e.id, e]));
  const activeRecords = records.filter((r) => !r.mastered);
  const masteredRecords = records.filter((r) => r.mastered);

  const groupedByExam = activeRecords.reduce<Record<string, MistakeRecord[]>>((acc, rec) => {
    (acc[rec.examId] ||= []).push(rec);
    return acc;
  }, {});

  return (
    <section className="rounded-2xl border border-[#E2E8F0] dark:border-[#26354D] bg-white dark:bg-[#111B2E] p-5 sm:p-6 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#032D60] dark:text-white flex items-center gap-2">
            <RotateCcw className="h-5 w-5 text-[#DD7A01]" />
            Boîte à erreurs intelligente
          </h2>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
            Une question n’est considérée maîtrisée qu’après <strong>2 bonnes réponses sûres consécutives</strong>.
          </p>
        </div>

        <div className="flex gap-2 text-xs font-bold font-mono-tabular">
          <span className="rounded-lg bg-[#DD7A01]/15 px-2.5 py-1 text-[#B45309] dark:text-[#FBBF24]">
            {activeRecords.length} à revoir
          </span>
          <span className="rounded-lg bg-[#2E8445]/15 px-2.5 py-1 text-[#2E8445] dark:text-[#6EE7B7]">
            {masteredRecords.length} maîtrisée(s)
          </span>
        </div>
      </div>

      {activeRecords.length === 0 ? (
        <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#0B1220] border border-[#E2E8F0] dark:border-[#26354D] p-6 text-center text-sm text-[#64748B] dark:text-[#94A3B8]">
          {records.length === 0
            ? 'Aucune erreur enregistrée pour le moment. Lancez un examen blanc pour alimenter votre boîte à erreurs.'
            : 'Bravo ! Toutes les questions de votre boîte à erreurs sont actuellement maîtrisées (2/2).'}
        </div>
      ) : (
        <div className="space-y-4">
          {Object.entries(groupedByExam).map(([examId, recs]) => {
            const exam = examMap.get(examId);
            if (!exam) return null;
            return (
              <div
                key={examId}
                className="rounded-xl border border-[#E2E8F0] dark:border-[#26354D] bg-[#F8FAFC] dark:bg-[#0B1220] p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-mono-tabular text-[11px] font-bold text-[#0176D3]">
                      {exam.shortCode}
                    </span>
                    <h3 className="text-sm font-bold text-[#0F172A] dark:text-white">
                      {exam.title} ({recs.length} question{recs.length > 1 ? 's' : ''})
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onReplayExamMistakes(examId, recs.map((r) => r.questionId))}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#DD7A01] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#B45309] cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    Rejouer ces {recs.length} question(s)
                  </button>
                </div>

                <ul className="divide-y divide-[#E2E8F0] dark:divide-[#26354D]">
                  {recs.slice(0, 8).map((r) => {
                    const q = exam.questions.find((qq) => qq.id === r.questionId);
                    if (!q) return null;
                    return (
                      <li key={r.questionId} className="flex items-start justify-between gap-3 py-2.5 text-xs">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            {r.lastOutcome === 'false_success' && (
                              <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-[#6D28D9]" />
                            )}
                            <span className="font-semibold text-[#0F172A] dark:text-white truncate">
                              {q.objective}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[#64748B] dark:text-[#94A3B8] line-clamp-1">
                            {q.promptFr}
                          </p>
                        </div>

                        <span className="shrink-0 font-mono-tabular rounded-md border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#111B2E] px-2 py-0.5 text-[11px] font-bold text-[#334155] dark:text-[#CBD5E1]">
                          {r.consecutiveCorrect}/2
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      )}

      {masteredRecords.length > 0 && (
        <div className="flex items-center gap-2 text-xs text-[#2E8445] dark:text-[#6EE7B7] font-medium pt-2 border-t border-[#E2E8F0] dark:border-[#26354D]">
          <CheckCircle2 className="h-4 w-4" />
          {masteredRecords.length} question(s) déjà validée(s) 2 fois de suite sans hésitation.
        </div>
      )}
    </section>
  );
}
