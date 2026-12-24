import {
  Cloud,
  ExternalLink,
  History,
  LayoutGrid,
  LogIn,
  LogOut,
  PlayCircle,
  X,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ThemeToggle } from './ThemeToggle';

export function Navbar() {
  const location = useLocation();
  const {
    activeSession,
    getExamById,
    attempts,
    user,
    authBusy,
    authError,
    authFallbackUrl,
    clearAuthError,
    signIn,
    signOut,
  } = useApp();

  const isHome = location.pathname === '/' || location.pathname.startsWith('/exam/');
  const isHistory = location.pathname.startsWith('/historique');
  const activeExam = activeSession ? getExamById(activeSession.examId) : undefined;

  return (
    <>
      <header className="no-print sticky top-0 z-40 border-b border-[#E2E8F0] dark:border-[#26354D] bg-white/95 dark:bg-[#111B2E]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2.5 group min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#032D60] text-white shadow-sm group-hover:bg-[#0176D3] transition-colors">
              <Cloud className="h-5 w-5" strokeWidth={2.2} />
            </div>
            <div className="min-w-0 hidden sm:block">
              <div className="flex items-center gap-1.5">
                <span className="truncate text-sm font-bold tracking-tight text-[#032D60] dark:text-white sm:text-base">
                  CertifPrep
                </span>
                <span className="rounded bg-[#0176D3]/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#0176D3]">
                  Salesforce
                </span>
              </div>
              <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8] truncate">
                Simulateur multi-certifications · Style OnVUE
              </p>
            </div>
          </Link>

          <nav className="flex items-center gap-1 sm:gap-2">
            <Link
              to="/"
              className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-xs sm:px-2.5 sm:text-sm font-medium transition-colors ${
                isHome
                  ? 'bg-[#0176D3]/10 text-[#0176D3] dark:bg-[#0176D3]/20 dark:text-[#60A5FA]'
                  : 'text-[#475569] dark:text-[#CBD5E1] hover:bg-[#F1F5F9] dark:hover:bg-[#1A2740]'
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
              <span>Catalogue</span>
            </Link>

            <Link
              to="/historique"
              className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-xs sm:px-2.5 sm:text-sm font-medium transition-colors ${
                isHistory
                  ? 'bg-[#0176D3]/10 text-[#0176D3] dark:bg-[#0176D3]/20 dark:text-[#60A5FA]'
                  : 'text-[#475569] dark:text-[#CBD5E1] hover:bg-[#F1F5F9] dark:hover:bg-[#1A2740]'
              }`}
            >
              <History className="h-4 w-4" />
              <span>Historique</span>
              {attempts.length > 0 && (
                <span className="hidden sm:inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E2E8F0] dark:bg-[#26354D] px-1.5 text-[11px] font-semibold text-[#334155] dark:text-[#E2E8F0]">
                  {attempts.length}
                </span>
              )}
            </Link>

            {activeSession && activeExam && (
              <Link
                to={`/exam/${activeExam.id}/session`}
                className="hidden lg:inline-flex items-center gap-1.5 rounded-lg bg-[#DD7A01]/10 px-2.5 py-2 text-xs font-semibold text-[#B45309] dark:text-[#FBBF24] hover:bg-[#DD7A01]/20 transition-colors"
              >
                <PlayCircle className="h-4 w-4" />
                Reprendre ({activeExam.shortCode})
              </Link>
            )}

            <div className="ml-1 pl-2 border-l border-[#E2E8F0] dark:border-[#26354D] flex items-center gap-1.5">
              {user ? (
                <div className="flex items-center gap-1.5">
                  <span
                    className="hidden md:inline max-w-[120px] truncate text-xs font-semibold text-[#0F172A] dark:text-white"
                    title={user.email || ''}
                  >
                    {user.displayName?.split(' ')[0] || user.email}
                  </span>
                  <button
                    type="button"
                    onClick={() => void signOut()}
                    title="Se déconnecter"
                    aria-label="Se déconnecter"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] dark:border-[#26354D] bg-white dark:bg-[#1A2740] text-[#475569] dark:text-[#CBD5E1] hover:bg-[#F1F5F9] cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => void signIn()}
                  disabled={authBusy}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0176D3] px-2.5 sm:px-3 text-xs font-semibold text-white hover:bg-[#014486] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Connexion Google</span>
                </button>
              )}

              <ThemeToggle />
            </div>
          </nav>
        </div>
      </header>

      {authError && (
        <div
          role="alert"
          className="no-print mx-auto mt-3 flex max-w-7xl flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DD7A01]/40 bg-[#FFFBEB] dark:bg-[#DD7A01]/15 px-4 py-2.5 text-xs text-[#92400E] dark:text-[#FDE68A]"
        >
          <span>{authError}</span>
          <div className="flex items-center gap-3">
            {authFallbackUrl && (
              <a
                href={authFallbackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold underline"
              >
                Ouvrir dans le navigateur pour se connecter
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={clearAuthError}
              className="rounded p-0.5 hover:bg-black/10 cursor-pointer"
              aria-label="Fermer l'alerte"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
