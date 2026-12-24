interface ScoreGaugeProps {
  scorePercent: number;
  passingScorePercent: number;
  passed: boolean;
}

/**
 * Crisp SVG circular gauge with an explicit threshold marker at passingScorePercent.
 * Uses pure SVG + hex colors so PNG export via html-to-image/html2canvas is pixel-perfect.
 */
export function ScoreGauge({ scorePercent, passingScorePercent, passed }: ScoreGaugeProps) {
  const size = 164;
  const strokeWidth = 14;
  const center = size / 2;
  const radius = center - strokeWidth - 6;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, scorePercent));
  const dashOffset = circumference * (1 - clamped / 100);

  // Threshold marker coordinates (starting from top -90deg)
  const thresholdAngle = (passingScorePercent / 100) * 2 * Math.PI - Math.PI / 2;
  const innerR = radius - strokeWidth / 2 - 4;
  const outerR = radius + strokeWidth / 2 + 4;
  const tx1 = center + innerR * Math.cos(thresholdAngle);
  const ty1 = center + innerR * Math.sin(thresholdAngle);
  const tx2 = center + outerR * Math.cos(thresholdAngle);
  const ty2 = center + outerR * Math.sin(thresholdAngle);

  const primaryColor = passed ? '#2E8445' : '#BA0517';
  const trackColor = '#E2E8F0';

  return (
    <div className="relative inline-flex flex-col items-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-label={`Score ${scorePercent}%`}>
        {/* Background track */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        {/* Score progress arc */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={primaryColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${center} ${center})`}
        />
        {/* Threshold marker tick */}
        <line
          x1={tx1}
          y1={ty1}
          x2={tx2}
          y2={ty2}
          stroke="#032D60"
          strokeWidth={3}
          strokeLinecap="round"
        />
        <text
          x={center}
          y={center - 4}
          textAnchor="middle"
          fill={primaryColor}
          fontSize="34"
          fontWeight="800"
          fontFamily="JetBrains Mono, Inter, sans-serif"
        >
          {scorePercent}%
        </text>
        <text
          x={center}
          y={center + 18}
          textAnchor="middle"
          fill="#475569"
          fontSize="11"
          fontWeight="600"
          fontFamily="Inter, sans-serif"
        >
          Seuil : {passingScorePercent}%
        </text>
      </svg>
    </div>
  );
}
