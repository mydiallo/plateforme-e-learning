import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import type { DomainResult } from '../../types/exam';

interface DomainRadarChartProps {
  domainResults: DomainResult[];
  passingScorePercent: number;
}

export function DomainRadarChart({ domainResults, passingScorePercent }: DomainRadarChartProps) {
  const data = domainResults.map((d) => ({
    domain: d.shortName,
    score: d.scorePercent,
    seuil: passingScorePercent,
  }));

  if (data.length < 3) {
    return (
      <div
        className="flex h-60 items-center justify-center rounded-xl p-4 text-center text-xs"
        style={{ backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', color: '#64748B' }}
      >
        Le graphique radar comparatif s’affiche à partir de 3 domaines évalués dans la session.
      </div>
    );
  }

  return (
    <div className="h-64 w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="58%" margin={{ top: 10, right: 20, bottom: 10, left: 20 }} data={data}>
          <PolarGrid stroke="#CBD5E1" />
          <PolarAngleAxis
            dataKey="domain"
            tick={{ fill: '#0F172A', fontSize: 11, fontWeight: 600 }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={{ fill: '#64748B', fontSize: 10 }}
            tickCount={5}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#FFFFFF',
              borderColor: '#E2E8F0',
              borderRadius: 10,
              fontSize: 12,
              color: '#0F172A',
            }}
          />
          <Radar
            name={`Seuil (${passingScorePercent}%)`}
            dataKey="seuil"
            stroke="#032D60"
            strokeWidth={1.5}
            strokeDasharray="4 4"
            fill="#032D60"
            fillOpacity={0.05}
            isAnimationActive={false}
          />
          <Radar
            name="Score obtenu"
            dataKey="score"
            stroke="#0176D3"
            strokeWidth={2.5}
            fill="#0176D3"
            fillOpacity={0.28}
            isAnimationActive={false}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
