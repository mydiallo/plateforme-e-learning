import { AlertOctagon, CheckCircle2, ExternalLink, TrendingUp } from 'lucide-react';
import type { DomainResult, PriorityResourceRecommendation } from '../../types/exam';

interface DiagnosticSummaryProps {
  domainResults: DomainResult[];
  priorityResources: PriorityResourceRecommendation[];
}

export function DiagnosticSummary({ domainResults, priorityResources }: DiagnosticSummaryProps) {
  const strong = domainResults.filter((d) => d.status === 'strong');
  const consolidate = domainResults.filter((d) => d.status === 'consolidate');
  const critical = [...domainResults]
    .filter((d) => d.status === 'critical')
    .sort((a, b) => b.weightedImpact - a.weightedImpact);

  return (
    <div className="space-y-4">
      {/* 3 diagnostic blocks */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {/* Strengths >= 75% */}
        <div
          className="rounded-xl p-4 space-y-2"
          style={{ backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0' }}
        >
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide" style={{ color: '#2E8445' }}>
            <CheckCircle2 className="h-4 w-4" />
            Points forts (≥ 75 %)
          </div>
          {strong.length === 0 ? (
            <p className="text-xs" style={{ color: '#475569' }}>
              Aucun domaine ≥ 75 % sur cette tentative.
            </p>
          ) : (
            <ul className="space-y-1.5 text-xs">
              {strong.map((d) => (
                <li key={d.domainId} className="flex justify-between gap-2 font-semibold" style={{ color: '#14532D' }}>
                  <span className="whitespace-nowrap">{d.shortName}</span>
                  <span className="font-mono-tabular shrink-0 whitespace-nowrap">{d.scorePercent}%</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Consolidate 65-74% */}
        <div
          className="rounded-xl p-4 space-y-2"
          style={{ backgroundColor: '#FFFBEB', border: '1px solid #FDE68A' }}
        >
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide" style={{ color: '#B45309' }}>
            <TrendingUp className="h-4 w-4" />
            À consolider (65–74 %)
          </div>
          {consolidate.length === 0 ? (
            <p className="text-xs" style={{ color: '#475569' }}>
              Aucun domaine dans cette zone intermédiaire.
            </p>
          ) : (
            <ul className="space-y-1.5 text-xs">
              {consolidate.map((d) => (
                <li key={d.domainId} className="flex justify-between gap-2 font-semibold" style={{ color: '#78350F' }}>
                  <span className="whitespace-nowrap">{d.shortName}</span>
                  <span className="font-mono-tabular shrink-0 whitespace-nowrap">{d.scorePercent}%</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Critical < 65% sorted by weighted impact */}
        <div
          className="rounded-xl p-4 space-y-2"
          style={{ backgroundColor: '#FEF2F2', border: '1px solid #FECACA' }}
        >
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide" style={{ color: '#BA0517' }}>
            <AlertOctagon className="h-4 w-4" />
            Priorités critiques (&lt; 65 %)
          </div>
          {critical.length === 0 ? (
            <p className="text-xs" style={{ color: '#475569' }}>
              Excellent ! Aucun domaine sous le seuil critique.
            </p>
          ) : (
            <ul className="space-y-1.5 text-xs">
              {critical.map((d) => (
                <li key={d.domainId} className="flex items-center justify-between gap-2 font-semibold" style={{ color: '#7F1D1D' }}>
                  <span className="whitespace-nowrap">{d.shortName}</span>
                  <span className="font-mono-tabular shrink-0 whitespace-nowrap text-[11px]">
                    {d.scorePercent}% · impact {d.weightedImpact}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Top 3 priority official resources */}
      {priorityResources.length > 0 && (
        <div
          className="rounded-xl p-4 space-y-2.5"
          style={{ backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}
        >
          <h4 className="text-xs font-bold uppercase tracking-wide" style={{ color: '#032D60' }}>
            Top 3 des ressources officielles prioritaires à réviser
          </h4>
          <ol className="space-y-2">
            {priorityResources.map((rec, i) => (
              <li
                key={rec.resource.url}
                className="flex flex-col gap-1 rounded-lg p-2.5"
                style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0' }}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1.5 sm:gap-2">
                  <a
                    href={rec.resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-1.5 text-xs font-bold hover:underline min-w-0 sm:flex-1"
                    style={{ color: '#0176D3' }}
                  >
                    <span
                      className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold"
                      style={{ backgroundColor: '#0176D3', color: '#FFFFFF' }}
                    >
                      {i + 1}
                    </span>
                    <span className="break-words">{rec.resource.title}</span>
                    <ExternalLink className="mt-0.5 h-3 w-3 shrink-0" />
                  </a>
                  <span
                    className="font-mono-tabular text-[10px] font-bold self-start shrink-0 rounded px-1.5 py-0.5 ml-5 sm:ml-0"
                    style={{
                      backgroundColor: rec.domainScorePercent < 65 ? '#FEE2E2' : '#E0F2FE',
                      color: rec.domainScorePercent < 65 ? '#BA0517' : '#0369A1',
                    }}
                  >
                    {rec.domainName} ({rec.domainScorePercent}%)
                  </span>
                </div>
                <span className="text-[10px] break-all pl-5" style={{ color: '#64748B' }}>
                  {rec.resource.url}
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
