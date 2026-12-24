import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { DomainResult } from '../../types/exam';

interface DomainBarChartProps {
  domainResults: DomainResult[];
  passingScorePercent: number;
}

function barColorForScore(score: number): string {
  if (score >= 75) return '#2E8445';
  if (score >= 65) return '#DD7A01';
  return '#BA0517';
}

export function DomainBarChart({ domainResults, passingScorePercent }: DomainBarChartProps) {
  const data = domainResults.map((d) => ({
    name: `${d.shortName} (${d.weightPercent}%)`,
    score: d.scorePercent,
    fraction: `${d.correctCount}/${d.totalCount}`,
    fullName: d.domainName,
    weight: d.weightPercent,
  }));

  return (
    <div className="space-y-3 min-w-0">
      <div className="h-60 w-full min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 24, right: 28, left: 6, bottom: 8 }}
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
            <XAxis
              type="number"
              domain={[0, 100]}
              tickFormatter={(v) => `${v}%`}
              tick={{ fill: '#475569', fontSize: 11 }}
              stroke="#CBD5E1"
            />
            <YAxis
              type="category"
              dataKey="name"
              width={132}
              tick={{ fill: '#0F172A', fontSize: 11, fontWeight: 600 }}
              stroke="#CBD5E1"
            />
            <Tooltip
              formatter={(value: number, _name, item) => [
                `${value}% (${item.payload.fraction})`,
                item.payload.fullName,
              ]}
              contentStyle={{
                backgroundColor: '#FFFFFF',
                borderColor: '#E2E8F0',
                borderRadius: 10,
                fontSize: 12,
                color: '#0F172A',
              }}
            />
            <ReferenceLine
              x={passingScorePercent}
              stroke="#032D60"
              strokeWidth={2}
              strokeDasharray="4 4"
              label={{
                value: `Seuil ${passingScorePercent}%`,
                position: 'top',
                dy: -6,
                fill: '#032D60',
                fontSize: 10,
                fontWeight: 700,
              }}
            />
            <Bar dataKey="score" radius={[0, 6, 6, 0]} barSize={24} isAnimationActive={false}>
              {data.map((entry, idx) => (
                <Cell key={`cell-${idx}`} fill={barColorForScore(entry.score)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Clear inline table strip for immediate PNG legibility */}
      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
        {domainResults.map((d) => (
          <div
            key={d.domainId}
            className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-xs"
            style={{ backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}
          >
            <span className="font-semibold min-w-0" style={{ color: '#0F172A' }}>
              {d.shortName} <span style={{ color: '#64748B', fontWeight: 500 }}>({d.weightPercent}%)</span>
            </span>
            <span
              className="font-mono-tabular font-bold shrink-0 whitespace-nowrap"
              style={{ color: barColorForScore(d.scorePercent) }}
            >
              {d.correctCount}/{d.totalCount} · {d.scorePercent}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
