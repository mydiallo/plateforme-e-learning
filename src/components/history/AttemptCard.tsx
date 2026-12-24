import { ArrowRight, Calendar, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ExamAttempt } from '../../types/exam';
import { formatDuration } from '../../utils/scoring';

export function AttemptCard({ attempt }: { attempt: ExamAttempt }) {
  const dateLabel = new Date(attempt.completedAt).toLocaleString('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <article className="flex flex-col rounded-2xl border border-[#E2E8F0] dark:border-[#26354D] bg-white dark:bg-[#111B2E] p-5 shadow-sm hover:shadow-md transition-all">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-mono-tabular rounded bg-[#032D60] px-2 py-0.5 text-[10px] font-bold text-white">
              {attempt.examShortCode}
            </span>
            <span className="text-[11px] text-[#64748B] dark:text-[#94A3B8] inline-flex items-center gap-1">
              <Calendar className="h-3 w-3" /> {dateLabel}
            </span>
          </div>
          <h3 className="mt-1.5 truncate text-sm font-bold text-[#0F172A] dark:text-white">
            {attempt.examTitle}
          </h3>
        </div>

        <span
          className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-extrabold ${
            attempt.passed
              ? 'bg-[#2E8445]/15 text-[#2E8445] dark:text-[#6EE7B7]'
              : 'bg-[#BA0517]/15 text-[#BA0517] dark:text-[#FCA5A5]'
          }`}
        >
          {attempt.passed ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
          {attempt.scorePercent}%
        </span>
      </div>

      {/* Mini domain bars */}
      <div className="mt-4 space-y-1.5">
        {attempt.domainResults.map((d) => (
          <div key={d.domainId} className="space-y-0.5">
            <div className="flex justify-between text-[11px]">
              <span className="truncate text-[#475569] dark:text-[#CBD5E1]">{d.shortName}</span>
              <span className="font-mono-tabular font-semibold text-[#0F172A] dark:text-white">
                {d.scorePercent}%
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[#E2E8F0] dark:bg-[#1A2740] overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${d.scorePercent}%`,
                  backgroundColor:
                    d.scorePercent >= 75 ? '#2E8445' : d.scorePercent >= 65 ? '#DD7A01' : '#BA0517',
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#E2E8F0] dark:border-[#26354D] text-xs">
        <span className="inline-flex items-center gap-1 font-mono-tabular text-[#64748B] dark:text-[#94A3B8]">
          <Clock className="h-3.5 w-3.5" /> {formatDuration(attempt.durationUsedSeconds)}
        </span>
        <Link
          to={`/results/${attempt.id}`}
          className="inline-flex items-center gap-1 font-semibold text-[#0176D3] dark:text-[#60A5FA] hover:underline"
        >
          Rapport & PNG <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
