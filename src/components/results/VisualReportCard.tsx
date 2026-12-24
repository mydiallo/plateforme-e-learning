import { Calendar, CheckCircle2, Cloud, Clock, ShieldAlert, XCircle } from 'lucide-react';
import { forwardRef } from 'react';
import type { ExamAttempt } from '../../types/exam';
import { formatDuration } from '../../utils/scoring';
import { ScoreGauge } from './ScoreGauge';
import { DomainBarChart } from './DomainBarChart';
import { DomainRadarChart } from './DomainRadarChart';
import { QuestionMatrix } from './QuestionMatrix';
import { DiagnosticSummary } from './DiagnosticSummary';

interface VisualReportCardProps {
  attempt: ExamAttempt;
  onSelectQuestion: (questionId: string) => void;
}

/**
 * Dedicated white-background high-resolution card captured via html-to-image / html2canvas.
 * Every surface uses explicit hex colors so exports stay crisp regardless of dark mode.
 */
export const VisualReportCard = forwardRef<HTMLDivElement, VisualReportCardProps>(
  function VisualReportCard({ attempt, onSelectQuestion }, ref) {
    const formattedDate = new Date(attempt.completedAt).toLocaleString('fr-FR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const modeLabel =
      attempt.mode === 'mock'
        ? 'Examen blanc réel'
        : attempt.mode === 'practice'
        ? 'Entraînement guidé'
        : 'Session ciblée';

    return (
      <div
        ref={ref}
        className="visual-report-card rounded-2xl overflow-hidden shadow-md"
        style={{
          backgroundColor: '#FFFFFF',
          border: '1px solid #E2E8F0',
          color: '#0F172A',
        }}
      >
        {/* Result banner */}
        <div
          className="px-6 py-5 sm:px-8 sm:py-6"
          style={{
            backgroundColor: '#032D60',
            color: '#FFFFFF',
          }}
        >
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider"
                  style={{ backgroundColor: '#0176D3', color: '#FFFFFF' }}
                >
                  <Cloud className="h-3.5 w-3.5" />
                  {attempt.examShortCode}
                </span>
                <span
                  className="rounded-md px-2 py-0.5 text-[11px] font-medium"
                  style={{ backgroundColor: 'rgba(255,255,255,0.14)', color: '#E2E8F0' }}
                >
                  {modeLabel}
                </span>
                {attempt.unscoredTotal > 0 && (
                  <span
                    className="rounded-md px-2 py-0.5 text-[11px] font-medium"
                    style={{ backgroundColor: 'rgba(255,255,255,0.14)', color: '#E2E8F0' }}
                  >
                    +{attempt.unscoredTotal} pilote(s) non notée(s)
                  </span>
                )}
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold leading-tight" style={{ color: '#FFFFFF' }}>
                {attempt.examTitle}
              </h2>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs" style={{ color: '#CBD5E1' }}>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  {formattedDate}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono-tabular whitespace-nowrap">
                  <Clock className="h-3.5 w-3.5 shrink-0" />
                  Temps : {formatDuration(attempt.durationUsedSeconds)} / {formatDuration(attempt.durationAllowedSeconds)}
                </span>
              </div>
            </div>

            {/* Pass/Fail badge + circular gauge */}
            <div className="flex items-center gap-5 shrink-0">
              <div className="flex flex-col items-end gap-1.5">
                <div
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-lg font-extrabold tracking-wide shadow-sm"
                  style={{
                    backgroundColor: attempt.passed ? '#2E8445' : '#BA0517',
                    color: '#FFFFFF',
                  }}
                >
                  {attempt.passed ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    <XCircle className="h-5 w-5" />
                  )}
                  {attempt.passed ? 'PASS' : 'FAIL'}
                </div>
                <span className="font-mono-tabular text-xs font-semibold whitespace-nowrap" style={{ color: '#E2E8F0' }}>
                  {attempt.scoredCorrect} / {attempt.scoredTotal} bonnes réponses
                </span>
              </div>

              <div
                className="rounded-2xl p-2"
                style={{ backgroundColor: '#FFFFFF', boxShadow: '0 4px 12px rgba(0,0,0,0.12)' }}
              >
                <ScoreGauge
                  scorePercent={attempt.scorePercent}
                  passingScorePercent={attempt.passingScorePercent}
                  passed={attempt.passed}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-8 space-y-6">
          {/* Quick alert KPI row */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl p-3" style={{ backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0' }}>
              <div className="text-[11px] font-semibold" style={{ color: '#166534' }}>Bonnes réponses</div>
              <div className="mt-0.5 font-mono-tabular text-lg font-extrabold" style={{ color: '#14532D' }}>
                {attempt.scoredCorrect} / {attempt.scoredTotal}
              </div>
            </div>

            <div className="rounded-xl p-3" style={{ backgroundColor: '#FEF2F2', border: '1px solid #FECACA' }}>
              <div className="text-[11px] font-semibold" style={{ color: '#991B1B' }}>Erreurs notées</div>
              <div className="mt-0.5 font-mono-tabular text-lg font-extrabold" style={{ color: '#7F1D1D' }}>
                {attempt.scoredTotal - attempt.scoredCorrect}
              </div>
            </div>

            <div className="rounded-xl p-3" style={{ backgroundColor: '#F5F3FF', border: '1px solid #DDD6FE' }}>
              <div className="flex items-center gap-1 text-[11px] font-semibold" style={{ color: '#5B21B6' }}>
                <ShieldAlert className="h-3.5 w-3.5" /> Fausses réussites
              </div>
              <div className="mt-0.5 font-mono-tabular text-lg font-extrabold" style={{ color: '#4C1D95' }}>
                {attempt.falseSuccessCount}
              </div>
            </div>

            <div className="rounded-xl p-3" style={{ backgroundColor: '#FFFBEB', border: '1px solid #FDE68A' }}>
              <div className="text-[11px] font-semibold" style={{ color: '#92400E' }}>Marquées / Vides</div>
              <div className="mt-0.5 font-mono-tabular text-lg font-extrabold" style={{ color: '#78350F' }}>
                {attempt.flaggedCount} / {attempt.unansweredCount}
              </div>
            </div>
          </div>

          {/* Charts row: Horizontal Bar + Radar */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div
              className="lg:col-span-7 rounded-xl p-4 sm:p-5 min-w-0"
              style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0' }}
            >
              <h3 className="mb-2 text-sm font-bold" style={{ color: '#032D60' }}>
                Performance par domaine (ligne de seuil {attempt.passingScorePercent} %)
              </h3>
              <DomainBarChart
                domainResults={attempt.domainResults}
                passingScorePercent={attempt.passingScorePercent}
              />
            </div>

            <div
              className="lg:col-span-5 rounded-xl p-4 sm:p-5 min-w-0"
              style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0' }}
            >
              <h3 className="mb-2 text-sm font-bold" style={{ color: '#032D60' }}>
                Radar comparatif des compétences
              </h3>
              <DomainRadarChart
                domainResults={attempt.domainResults}
                passingScorePercent={attempt.passingScorePercent}
              />
            </div>
          </div>

          {/* Question Matrix */}
          <div
            className="rounded-xl p-4 sm:p-5 space-y-2.5"
            style={{ backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold" style={{ color: '#032D60' }}>
                Matrice visuelle des questions (cliquez pour ouvrir la correction)
              </h3>
              <span className="text-[11px] font-medium" style={{ color: '#64748B' }}>
                {attempt.questionSnapshots.length} question(s)
              </span>
            </div>
            <QuestionMatrix snapshots={attempt.questionSnapshots} onSelectQuestion={onSelectQuestion} />
          </div>

          {/* Diagnostic & Top 3 resources */}
          <DiagnosticSummary
            domainResults={attempt.domainResults}
            priorityResources={attempt.priorityResources}
          />

          {/* Subtle footer watermark for exported PNG */}
          <div
            className="flex flex-wrap items-center justify-between gap-2 pt-4 text-[11px]"
            style={{ borderTop: '1px solid #E2E8F0', color: '#64748B' }}
          >
            <span className="font-semibold" style={{ color: '#032D60' }}>
              CertifPrep Salesforce — Rapport d’évaluation simulé
            </span>
            <span className="font-mono-tabular">
              Impact pondéré = poids du domaine × taux d’erreur
            </span>
          </div>
        </div>
      </div>
    );
  }
);
