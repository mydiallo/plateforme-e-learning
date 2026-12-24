import { AlertTriangle, Clock, Grid3X3, Pause, Play, X } from 'lucide-react';
import { ThemeToggle } from '../layout/ThemeToggle';
import type { LanguageMode, SessionMode } from '../../types/exam';
import { formatDuration } from '../../utils/scoring';

interface ExamHeaderProps {
  examTitle: string;
  shortCode: string;
  mode: SessionMode;
  language: LanguageMode;
  currentIndex: number;
  totalQuestions: number;
  remainingSeconds: number;
  paused: boolean;
  onTogglePause: () => void;
  onOpenPaletteMobile: () => void;
  onExit: () => void;
  onOpenSubmit: () => void;
}

export function ExamHeader({
  examTitle,
  shortCode,
  mode,
  language,
  currentIndex,
  totalQuestions,
  remainingSeconds,
  paused,
  onTogglePause,
  onOpenPaletteMobile,
  onExit,
  onOpenSubmit,
}: ExamHeaderProps) {
  const isCritical = remainingSeconds <= 300; // <= 5 min
  const isWarning = !isCritical && remainingSeconds <= 600; // <= 10 min

  const timerClasses = isCritical
    ? 'bg-[#BA0517] text-white animate-pulse border-[#FCA5A5]/50'
    : isWarning
    ? 'bg-[#DD7A01] text-white border-[#FCD34D]/50'
    : 'bg-white/10 text-white border-white/20';

  const modeLabel =
    mode === 'mock' ? 'Examen blanc' : mode === 'practice' ? 'Entraînement' : 'Session ciblée';
  const langLabel = language === 'en' ? 'EN' : language === 'fr' ? 'FR' : 'EN+FR';

  return (
    <header className="sticky top-0 z-40 bg-[#032D60] text-white shadow-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-3 sm:px-5">
        {/* Left: Exit & Title */}
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onExit}
            title="Quitter la session"
            aria-label="Quitter la session"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="truncate text-sm font-bold sm:text-base">{examTitle}</span>
              <span className="hidden md:inline-flex rounded bg-white/15 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide">
                {modeLabel}
              </span>
              <span className="hidden sm:inline-flex rounded bg-[#0176D3] px-1.5 py-0.5 text-[10px] font-bold">
                {langLabel}
              </span>
            </div>
            <p className="text-[11px] text-[#CBD5E1] font-mono-tabular">
              <span className="sm:hidden">{shortCode} · </span>
              Question <strong className="text-white">{currentIndex + 1}</strong> / {totalQuestions}
            </p>
          </div>
        </div>

        {/* Center/Right: Timer & Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono-tabular text-xs sm:text-sm font-bold ${timerClasses}`}
            aria-label={`Temps restant : ${formatDuration(remainingSeconds)}`}
          >
            {(isWarning || isCritical) ? (
              <AlertTriangle className="h-4 w-4 shrink-0" />
            ) : (
              <Clock className="h-4 w-4 shrink-0" />
            )}
            <span>{formatDuration(remainingSeconds)}</span>
          </div>

          {mode === 'practice' && (
            <button
              type="button"
              onClick={onTogglePause}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-2.5 py-1.5 text-xs font-semibold hover:bg-white/20 transition-colors cursor-pointer"
            >
              {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              {paused ? 'Reprendre' : 'Pause'}
            </button>
          )}

          <button
            type="button"
            onClick={onOpenPaletteMobile}
            className="inline-flex lg:hidden items-center gap-1 rounded-lg border border-white/20 bg-white/10 px-2.5 py-1.5 text-xs font-semibold hover:bg-white/20 cursor-pointer"
            aria-label="Ouvrir la grille des questions"
          >
            <Grid3X3 className="h-4 w-4" />
            <span className="hidden xs:inline">Grille</span>
          </button>

          <ThemeToggle compact />

          <button
            type="button"
            onClick={onOpenSubmit}
            className="hidden sm:inline-flex items-center rounded-lg bg-[#2E8445] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#236935] transition-colors cursor-pointer"
          >
            Soumettre
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1 w-full bg-white/15">
        <div
          className="h-full bg-[#38BDF8] transition-all duration-300"
          style={{ width: `${Math.round(((currentIndex + 1) / Math.max(1, totalQuestions)) * 100)}%` }}
        />
      </div>
    </header>
  );
}
