import {
  ArrowLeft,
  Camera,
  Check,
  Copy,
  Loader2,
  Printer,
  RotateCcw,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { VisualReportCard } from '../components/results/VisualReportCard';
import {
  DetailedCorrection,
  type CorrectionFilter,
} from '../components/results/DetailedCorrection';
import {
  copyReportPngToClipboard,
  downloadReportPng,
} from '../utils/exportImage';

export function ResultsPage() {
  const { attemptId } = useParams<{ attemptId: string }>();
  const navigate = useNavigate();
  const { getAttemptById, getExamById, startSession } = useApp();

  const reportRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const [filter, setFilter] = useState<CorrectionFilter>('all');
  const [domainFilter, setDomainFilter] = useState<string>('all');
  const [highlightedQId, setHighlightedQId] = useState<string | null>(null);

  const attempt = attemptId ? getAttemptById(attemptId) : undefined;
  const exam = attempt ? getExamById(attempt.examId) : undefined;

  if (!attempt || !exam) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16 text-center space-y-4">
        <h1 className="text-xl font-bold text-[#032D60] dark:text-white">
          Rapport introuvable
        </h1>
        <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
          Cette tentative n’existe plus dans l’historique local.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0176D3] px-4 py-2 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Retour au catalogue
        </Link>
      </main>
    );
  }

  const missedQuestionIds = attempt.questionSnapshots
    .filter((s) => s.outcome === 'incorrect' || s.outcome === 'unanswered' || s.outcome === 'false_success')
    .map((s) => s.questionId);

  const handleDownloadPng = async () => {
    if (!reportRef.current) return;
    setExporting(true);
    setFeedbackMsg(null);
    try {
      const filename = await downloadReportPng(
        reportRef.current,
        attempt.examShortCode,
        attempt.completedAt
      );
      setFeedbackMsg(`Capture PNG enregistrée : ${filename}`);
    } catch (err) {
      setFeedbackMsg(`Échec de l’export PNG : ${(err as Error).message}`);
    } finally {
      setExporting(false);
    }
  };

  const handleCopyPng = async () => {
    if (!reportRef.current) return;
    setExporting(true);
    setFeedbackMsg(null);
    try {
      const ok = await copyReportPngToClipboard(reportRef.current);
      if (ok) {
        setCopyState('copied');
        setFeedbackMsg('Capture copiée dans le presse-papiers !');
        window.setTimeout(() => setCopyState('idle'), 2500);
      } else {
        setCopyState('error');
        setFeedbackMsg('Le presse-papiers image n’est pas supporté par ce navigateur ; utilisez le bouton Télécharger PNG.');
      }
    } catch {
      setCopyState('error');
      setFeedbackMsg('Impossible de copier automatiquement l’image (essayez le téléchargement PNG).');
    } finally {
      setExporting(false);
    }
  };

  const handleReplayMissed = () => {
    if (missedQuestionIds.length === 0) return;
    startSession({
      examId: exam.id,
      mode: 'targeted',
      language: attempt.language,
      includeUnscoredPilots: true,
      showDomainBadgeInMock: true,
      selectedDomainIds: exam.domains.map((d) => d.id),
      questionLimit: 'all',
      mistakesOnly: false,
      specificQuestionIds: missedQuestionIds,
      shuffleQuestions: true,
      shuffleOptions: true,
    });
    navigate(`/exam/${exam.id}/session`);
  };

  const handleSelectQuestionFromMatrix = (questionId: string) => {
    setFilter('all');
    setDomainFilter('all');
    setHighlightedQId(questionId);
    window.setTimeout(() => {
      const el = document.getElementById(`corr-${questionId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 60);
    window.setTimeout(() => setHighlightedQId(null), 2600);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 space-y-6">
      {/* Top Action Toolbar (outside PNG ref & hidden on print) */}
      <div className="no-print flex flex-col gap-4 rounded-2xl border border-[#E2E8F0] dark:border-[#26354D] bg-white dark:bg-[#111B2E] p-4 sm:p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              to="/historique"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0176D3] dark:text-[#60A5FA] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Historique
            </Link>
            <h1 className="text-base sm:text-lg font-bold text-[#032D60] dark:text-white">
              Rapport d’évaluation visuel
            </h1>
          </div>

          <Link
            to={`/exam/${exam.id}/setup`}
            className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8] hover:text-[#0176D3]"
          >
            Nouvelle session {exam.shortCode} →
          </Link>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={exporting}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0176D3] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-[#014486] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {exporting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Camera className="h-4 w-4" />}
            Télécharger la capture d’écran (PNG)
          </button>

          <button
            type="button"
            onClick={handleCopyPng}
            disabled={exporting}
            className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#1A2740] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-white hover:bg-[#F8FAFC] disabled:opacity-60 transition-colors cursor-pointer"
          >
            {copyState === 'copied' ? (
              <Check className="h-4 w-4 text-[#2E8445]" />
            ) : (
              <Copy className="h-4 w-4 text-[#0176D3] dark:text-[#60A5FA]" />
            )}
            {copyState === 'copied' ? 'Copiée !' : 'Copier dans le presse-papiers'}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#1A2740] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#0F172A] dark:text-white hover:bg-[#F8FAFC] transition-colors cursor-pointer"
          >
            <Printer className="h-4 w-4 text-[#475569] dark:text-[#94A3B8]" />
            Imprimer / PDF
          </button>

          {missedQuestionIds.length > 0 && (
            <button
              type="button"
              onClick={handleReplayMissed}
              className="inline-flex items-center gap-2 rounded-xl bg-[#DD7A01] px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#B45309] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Rejouer les {missedQuestionIds.length} ratées / hésitantes
            </button>
          )}
        </div>

        {feedbackMsg && (
          <p className="text-xs font-medium text-[#0176D3] dark:text-[#60A5FA]" role="status">
            {feedbackMsg}
          </p>
        )}
      </div>

      {/* Level A: Dedicated Exportable Visual Report Card */}
      <VisualReportCard
        ref={reportRef}
        attempt={attempt}
        onSelectQuestion={handleSelectQuestionFromMatrix}
      />

      {/* Level B: Filterable Detailed Correction */}
      <div className="print-break-before">
        <DetailedCorrection
          exam={exam}
          attempt={attempt}
          filter={filter}
          onFilterChange={setFilter}
          domainFilter={domainFilter}
          onDomainFilterChange={setDomainFilter}
          highlightedQuestionId={highlightedQId}
        />
      </div>
    </main>
  );
}
