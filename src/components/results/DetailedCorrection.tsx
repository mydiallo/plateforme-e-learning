import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Flag,
  Languages,
  Lightbulb,
  PlayCircle,
  ShieldAlert,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { resolveQuestionResource } from '../../data/exams';
import type { ExamAttempt, ExamDefinition, QuestionSnapshot } from '../../types/exam';
import { formatDuration } from '../../utils/scoring';

export type CorrectionFilter = 'all' | 'incorrect' | 'false_success' | 'flagged';

interface DetailedCorrectionProps {
  exam: ExamDefinition;
  attempt: ExamAttempt;
  filter: CorrectionFilter;
  onFilterChange: (f: CorrectionFilter) => void;
  domainFilter: string;
  onDomainFilterChange: (d: string) => void;
  highlightedQuestionId?: string | null;
}

export function DetailedCorrection({
  exam,
  attempt,
  filter,
  onFilterChange,
  domainFilter,
  onDomainFilterChange,
  highlightedQuestionId,
}: DetailedCorrectionProps) {
  const [lang, setLang] = useState<'fr' | 'en'>(attempt.language === 'en' ? 'en' : 'fr');

  const qMap = new Map(exam.questions.map((q) => [q.id, q]));

  const filtered = attempt.questionSnapshots
    .map((snap, index) => ({ snap, index }))
    .filter(({ snap }) => {
      if (domainFilter !== 'all' && snap.domainId !== domainFilter) return false;
      if (filter === 'incorrect') return snap.outcome === 'incorrect' || snap.outcome === 'unanswered';
      if (filter === 'false_success') return snap.outcome === 'false_success';
      if (filter === 'flagged') return snap.flagged;
      return true;
    });

  const badgeForOutcome = (snap: QuestionSnapshot) => {
    switch (snap.outcome) {
      case 'correct_sure':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#2E8445]/10 px-2.5 py-0.5 text-xs font-bold text-[#2E8445] dark:text-[#6EE7B7]">
            <CheckCircle2 className="h-3.5 w-3.5" /> Correcte
          </span>
        );
      case 'false_success':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#6D28D9]/15 px-2.5 py-0.5 text-xs font-bold text-[#6D28D9] dark:text-[#C4B5FD]">
            <ShieldAlert className="h-3.5 w-3.5" /> Fausse réussite ({snap.confidence === 'guess' ? 'Au hasard' : 'Hésitant'})
          </span>
        );
      case 'unanswered':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#64748B]/15 px-2.5 py-0.5 text-xs font-bold text-[#475569] dark:text-[#CBD5E1]">
            Non répondue
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#BA0517]/10 px-2.5 py-0.5 text-xs font-bold text-[#BA0517] dark:text-[#FCA5A5]">
            <XCircle className="h-3.5 w-3.5" /> Erreur
          </span>
        );
    }
  };

  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-3 rounded-2xl border border-[#E2E8F0] dark:border-[#26354D] bg-white dark:bg-[#111B2E] p-4 sm:p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-[#032D60] dark:text-white">
            Correction détaillée question par question
          </h2>
          <button
            type="button"
            onClick={() => setLang((l) => (l === 'fr' ? 'en' : 'fr'))}
            className="no-print inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#1A2740] px-3 py-1.5 text-xs font-semibold text-[#334155] dark:text-[#CBD5E1] hover:border-[#0176D3] cursor-pointer"
          >
            <Languages className="h-3.5 w-3.5 text-[#0176D3]" />
            Affichage : {lang.toUpperCase()}
          </button>
        </div>

        <div className="no-print flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: 'all', label: `Toutes (${attempt.questionSnapshots.length})` },
                {
                  id: 'incorrect',
                  label: `Erreurs (${attempt.questionSnapshots.filter((s) => s.outcome === 'incorrect' || s.outcome === 'unanswered').length})`,
                },
                {
                  id: 'false_success',
                  label: `Fausses réussites (${attempt.questionSnapshots.filter((s) => s.outcome === 'false_success').length})`,
                },
                {
                  id: 'flagged',
                  label: `Marquées (${attempt.questionSnapshots.filter((s) => s.flagged).length})`,
                },
              ] as { id: CorrectionFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onFilterChange(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#0176D3] text-white'
                    : 'bg-[#F1F5F9] dark:bg-[#1A2740] text-[#475569] dark:text-[#CBD5E1] hover:bg-[#E2E8F0]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <select
            value={domainFilter}
            onChange={(e) => onDomainFilterChange(e.target.value)}
            aria-label="Filtrer par domaine"
            className="rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#0B1220] px-3 py-1.5 text-xs font-medium text-[#0F172A] dark:text-white"
          >
            <option value="all">Tous les domaines</option>
            {exam.domains.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} ({d.weightPercent}%)
              </option>
            ))}
          </select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#E2E8F0] dark:border-[#26354D] bg-white dark:bg-[#111B2E] p-8 text-center text-sm text-[#64748B] dark:text-[#94A3B8]">
          Aucune question ne correspond au filtre sélectionné.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map(({ snap, index }) => {
            const q = qMap.get(snap.questionId);
            if (!q) return null;
            const resourceInfo = resolveQuestionResource(exam, q);
            const isHighlighted = highlightedQuestionId === q.id;

            return (
              <article
                key={q.id}
                id={`corr-${q.id}`}
                className={`print-break-inside-avoid rounded-2xl border bg-white dark:bg-[#111B2E] p-5 sm:p-6 shadow-sm transition-all ${
                  isHighlighted
                    ? 'border-[#0176D3] ring-2 ring-[#0176D3]/30'
                    : 'border-[#E2E8F0] dark:border-[#26354D]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0] dark:border-[#26354D]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-tabular rounded-lg bg-[#032D60] px-2.5 py-1 text-xs font-bold text-white">
                      Q{index + 1}
                    </span>
                    <span className="rounded-lg bg-[#0176D3]/10 px-2.5 py-1 text-xs font-semibold text-[#0176D3] dark:text-[#60A5FA]">
                      {snap.domainName}
                    </span>
                    {snap.isUnscoredPilot && (
                      <span className="rounded-lg bg-[#6D28D9]/10 px-2 py-0.5 text-[11px] font-semibold text-[#6D28D9]">
                        Pilote (non notée)
                      </span>
                    )}
                    {snap.flagged && (
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#DD7A01]/15 px-2 py-0.5 text-[11px] font-bold text-[#B45309] dark:text-[#FBBF24]">
                        <Flag className="h-3 w-3 fill-current" /> Marquée
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex items-center gap-1 font-mono-tabular text-xs text-[#64748B] dark:text-[#94A3B8]">
                      <Clock className="h-3.5 w-3.5" /> {formatDuration(snap.timeSpentSec)}
                    </span>
                    {badgeForOutcome(snap)}
                  </div>
                </div>

                <p className="mt-4 text-sm sm:text-base font-medium leading-relaxed text-[#0F172A] dark:text-[#F8FAFC]">
                  {lang === 'en' ? q.promptEn : q.promptFr}
                </p>

                <div className="mt-4 space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = snap.selectedOptionIds.includes(opt.id);
                    const isCorrect = q.correctOptionIds.includes(opt.id);

                    let optStyle =
                      'border-[#E2E8F0] dark:border-[#26354D] bg-[#F8FAFC] dark:bg-[#0B1220]';
                    if (isCorrect) {
                      optStyle =
                        'border-[#2E8445] bg-[#2E8445]/10 dark:bg-[#2E8445]/20';
                    } else if (isSelected && !isCorrect) {
                      optStyle =
                        'border-[#BA0517] bg-[#BA0517]/10 dark:bg-[#BA0517]/20';
                    }

                    return (
                      <div key={opt.id} className={`rounded-xl border p-3 text-sm ${optStyle}`}>
                        <div className="flex items-start gap-2.5">
                          <span className="font-mono-tabular text-xs font-bold text-[#475569] dark:text-[#94A3B8] mt-0.5">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          <div className="flex-1 min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-[#0F172A] dark:text-[#F1F5F9]">
                                {lang === 'en' ? opt.textEn : opt.textFr}
                              </span>
                              <div className="flex items-center gap-1.5 shrink-0">
                                {isCorrect && (
                                  <span className="rounded bg-[#2E8445] px-1.5 py-0.5 text-[10px] font-bold text-white">
                                    Bonne réponse
                                  </span>
                                )}
                                {isSelected && !isCorrect && (
                                  <span className="rounded bg-[#BA0517] px-1.5 py-0.5 text-[10px] font-bold text-white">
                                    Votre choix
                                  </span>
                                )}
                                {isSelected && isCorrect && (
                                  <span className="rounded bg-[#0176D3] px-1.5 py-0.5 text-[10px] font-bold text-white">
                                    Votre choix
                                  </span>
                                )}
                              </div>
                            </div>

                            {!isCorrect && (opt.whyWrongFr || opt.whyWrongEn) && (
                              <p className="text-xs text-[#7F1D1D] dark:text-[#FECACA]">
                                <strong>Pourquoi c’est un piège :</strong>{' '}
                                {lang === 'en' ? opt.whyWrongEn || opt.whyWrongFr : opt.whyWrongFr || opt.whyWrongEn}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Explanation & Exam Reflex */}
                <div className="mt-4 space-y-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0B1220] p-4 border border-[#E2E8F0] dark:border-[#26354D]">
                  <p className="text-sm leading-relaxed text-[#0F172A] dark:text-[#E2E8F0]">
                    <strong className="text-[#032D60] dark:text-white">Pourquoi la bonne réponse est exacte : </strong>
                    {lang === 'en' ? q.explanationEn : q.explanationFr}
                  </p>

                  <div className="flex items-start gap-2 rounded-lg bg-[#FEF3C7]/80 dark:bg-[#DD7A01]/15 border border-[#F59E0B]/30 p-3 text-xs text-[#78350F] dark:text-[#FDE68A]">
                    <Lightbulb className="h-4 w-4 shrink-0 mt-0.5 text-[#D97706]" />
                    <div>
                      <strong>Réflexe d’examen :</strong> {q.examReflexFr}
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
                    {resourceInfo.videoUrl && q.videoTimestamp && (
                      <a
                        href={resourceInfo.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#BA0517] dark:text-[#FCA5A5] hover:underline"
                      >
                        <PlayCircle className="h-3.5 w-3.5" />
                        Vidéo CloudQualified à {q.videoTimestamp}
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
