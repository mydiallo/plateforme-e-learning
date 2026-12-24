import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  Layers,
  Target,
  Trash2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ExamAttempt, ExamDefinition } from '../../types/exam';
import { getExamReadiness } from '../../utils/scoring';

interface CertificationCardProps {
  exam: ExamDefinition;
  attempts: ExamAttempt[];
  onDeleteCustom?: (examId: string) => void;
}

export function CertificationCard({ exam, attempts, onDeleteCustom }: CertificationCardProps) {
  const readiness = getExamReadiness(exam, attempts);
  const scoredInBank = exam.questions.filter((q) => !q.isUnscoredPilot).length;
  const pilotInBank = exam.questions.filter((q) => q.isUnscoredPilot).length;
  const hasMultipleChoice = exam.questions.some((q) => q.type === 'multiple');

  const readinessStyles = {
    ready:
      'bg-[#2E8445]/10 text-[#2E8445] border-[#2E8445]/25 dark:bg-[#2E8445]/20 dark:text-[#6EE7B7]',
    almost:
      'bg-[#0176D3]/10 text-[#0176D3] border-[#0176D3]/25 dark:bg-[#0176D3]/20 dark:text-[#60A5FA]',
    progress:
      'bg-[#DD7A01]/10 text-[#B45309] border-[#DD7A01]/25 dark:bg-[#DD7A01]/20 dark:text-[#FBBF24]',
    new: 'bg-[#F1F5F9] text-[#475569] border-[#E2E8F0] dark:bg-[#1A2740] dark:text-[#94A3B8] dark:border-[#26354D]',
  }[readiness.level];

  return (
    <article className="flex flex-col rounded-2xl border border-[#E2E8F0] dark:border-[#26354D] bg-white dark:bg-[#111B2E] shadow-sm transition-all hover:shadow-md overflow-hidden">
      {/* Top accent bar matching cert badge */}
      <div className="h-1.5 w-full" style={{ backgroundColor: exam.badgeColor }} />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* Header badges */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
              style={{ backgroundColor: exam.badgeColor }}
            >
              <Award className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-mono-tabular text-[11px] font-bold uppercase tracking-wider text-[#0176D3] dark:text-[#60A5FA]">
                  {exam.shortCode}
                </span>
                <span className="rounded-md bg-[#F1F5F9] dark:bg-[#1A2740] px-2 py-0.5 text-[11px] font-medium text-[#475569] dark:text-[#CBD5E1]">
                  {exam.release}
                </span>
                {hasMultipleChoice && (
                  <span className="rounded-md bg-[#6D28D9]/10 px-2 py-0.5 text-[11px] font-medium text-[#6D28D9] dark:text-[#C4B5FD]">
                    Radio + Checkboxes
                  </span>
                )}
              </div>
              <h2 className="mt-1 text-lg font-bold leading-snug text-[#032D60] dark:text-white">
                {exam.title}
              </h2>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${readinessStyles}`}
          >
            {readiness.level === 'ready' && <CheckCircle2 className="h-3.5 w-3.5" />}
            {readiness.label}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
          {exam.descriptionFr}
        </p>

        {/* Key metrics grid */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#1A2740] p-3 border border-[#E2E8F0]/70 dark:border-[#26354D]">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8]">
              <Layers className="h-3.5 w-3.5" /> Questions
            </div>
            <div className="mt-1 font-mono-tabular text-sm font-bold text-[#0F172A] dark:text-white">
              {scoredInBank}
              {pilotInBank > 0 && (
                <span className="ml-1 text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8]">
                  +{pilotInBank}P
                </span>
              )}
            </div>
          </div>

          <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#1A2740] p-3 border border-[#E2E8F0]/70 dark:border-[#26354D]">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8]">
              <Clock className="h-3.5 w-3.5" /> Durée
            </div>
            <div className="mt-1 font-mono-tabular text-sm font-bold text-[#0F172A] dark:text-white">
              {exam.durationMinutes} min
            </div>
          </div>

          <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#1A2740] p-3 border border-[#E2E8F0]/70 dark:border-[#26354D]">
            <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8]">
              <Target className="h-3.5 w-3.5" /> Seuil
            </div>
            <div className="mt-1 font-mono-tabular text-sm font-bold text-[#0F172A] dark:text-white">
              {exam.passingScorePercent} %
            </div>
          </div>

          <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#1A2740] p-3 border border-[#E2E8F0]/70 dark:border-[#26354D]">
            <div className="text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8]">
              Meilleur / Essais
            </div>
            <div className="mt-1 font-mono-tabular text-sm font-bold text-[#0F172A] dark:text-white">
              {readiness.bestScore !== null ? (
                <span className={readiness.bestScore >= exam.passingScorePercent ? 'text-[#2E8445] dark:text-[#6EE7B7]' : 'text-[#BA0517] dark:text-[#FCA5A5]'}>
                  {readiness.bestScore} %
                </span>
              ) : (
                '—'
              )}
              <span className="ml-1 text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8]">
                ({readiness.attemptsCount})
              </span>
            </div>
          </div>
        </div>

        {/* Domains preview pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {exam.domains.map((domain) => (
            <span
              key={domain.id}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#26354D] bg-white dark:bg-[#0B1220] px-2 py-1 text-[11px] text-[#334155] dark:text-[#CBD5E1]"
            >
              <span className="font-medium truncate max-w-[160px]">{domain.shortName}</span>
              <span className="font-mono-tabular font-semibold text-[#0176D3] dark:text-[#60A5FA]">
                {domain.weightPercent}%
              </span>
            </span>
          ))}
        </div>

        {/* Footer actions */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E2E8F0] dark:border-[#26354D]">
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
            <a
              href={exam.officialGuideUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#475569] dark:text-[#94A3B8] hover:text-[#0176D3] dark:hover:text-[#60A5FA] transition-colors"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Guide officiel
              <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href={exam.officialTrailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#475569] dark:text-[#94A3B8] hover:text-[#0176D3] dark:hover:text-[#60A5FA] transition-colors"
            >
              Trailhead
              <ExternalLink className="h-3 w-3" />
            </a>
            {exam.isCustom && onDeleteCustom && (
              <button
                type="button"
                onClick={() => onDeleteCustom(exam.id)}
                className="inline-flex items-center gap-1 text-[#BA0517] hover:underline cursor-pointer"
                title="Supprimer cette certification importée"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Supprimer
              </button>
            )}
          </div>

          <Link
            to={`/exam/${exam.id}/setup`}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0176D3] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#014486] transition-colors w-full sm:w-auto"
          >
            Configurer une session
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
