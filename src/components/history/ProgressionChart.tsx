import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { ExamAttempt } from '../../types/exam';

interface ProgressionChartProps {
  attempts: ExamAttempt[];
  passingScorePercent: number;
}

export function ProgressionChart({ attempts, passingScorePercent }: ProgressionChartProps) {
  const ordered = [...attempts].sort(
    (a, b) => new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime()
  );

  const data = ordered.map((a, idx) => ({
    label: `#${idx + 1} (${new Date(a.completedAt).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
    })})`,
    score: a.scorePercent,
    exam: a.examShortCode,
  }));

  if (data.length === 0) {
    return (
      <div className="flex h-60 items-center justify-center rounded-xl border border-dashed border-[#CBD5E1] dark:border-[#334155] text-sm text-[#64748B] dark:text-[#94A3B8]">
        Terminez au moins une session pour afficher votre courbe de progression.
      </div>
    );
  }

  return (
    <div className="h-64 w-full min-w-0">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 20, right: 28, left: 4, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
          <XAxis dataKey="label" padding={{ left: 20, right: 20 }} tick={{ fill: '#64748B', fontSize: 11 }} />
          <YAxis domain={[0, 100]} tickFormatter={(v) => `${v}%`} tick={{ fill: '#64748B', fontSize: 11 }} />
          <Tooltip
            formatter={(value: number, _n, item) => [`${value}%`, item.payload.exam]}
            contentStyle={{
              backgroundColor: '#FFFFFF',
              borderColor: '#E2E8F0',
              borderRadius: 10,
              fontSize: 12,
              color: '#0F172A',
            }}
          />
          <ReferenceLine
            y={passingScorePercent}
            stroke="#2E8445"
            strokeWidth={2}
            strokeDasharray="5 5"
            label={{
              value: `Seuil ${passingScorePercent}%`,
              position: 'insideTopRight',
              fill: '#2E8445',
              fontSize: 11,
              fontWeight: 700,
            }}
          />
          <Line
            type="monotone"
            dataKey="score"
            stroke="#0176D3"
            strokeWidth={3}
            dot={{ r: 5, fill: '#0176D3', stroke: '#FFFFFF', strokeWidth: 2 }}
            activeDot={{ r: 7 }}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
