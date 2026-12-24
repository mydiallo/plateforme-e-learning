import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Check,
  Clock,
  ExternalLink,
  Languages,
  Play,
  Sliders,
  Target,
  Timer,
  Video,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import type { LanguageMode, SessionMode } from '../types/exam';
import { getWeakDomainScores } from '../utils/scoring';
import { getActiveMistakeIdsForExam } from '../utils/sessionBuilder';
import { buildVideoUrlWithTimestamp } from '../data/exams';

export function SessionSetupPage() {
  const { examId } = useParams<{ examId: string }>();
  const navigate = useNavigate();
  const { getExamById, attempts, mistakes, startSession } = useApp();

  const exam = examId ? getExamById(examId) : undefined;

  const [mode, setMode] = useState<SessionMode>('mock');
  const [language, setLanguage] = useState<LanguageMode>('bilingual');
  const [includeUnscoredPilots, setIncludeUnscoredPilots] = useState<boolean>(
    Boolean(exam && exam.unscoredQuestionCount > 0)
  );
  const [showDomainBadgeInMock, setShowDomainBadgeInMock] = useState<boolean>(false);
  const [selectedDomainIds, setSelectedDomainIds] = useState<string[]>(
    exam ? exam.domains.map((d) => d.id) : []
  );
  const [questionLimit, setQuestionLimit] = useState<number | 'all'>('all');
  const [mistakesOnly, setMistakesOnly] = useState<boolean>(false);

  const weakScores = useMemo(
    () => (exam ? getWeakDomainScores(exam.id, attempts) : {}),
    [exam, attempts]
  );

  const mistakeIds = useMemo(
    () => (exam ? getActiveMistakeIdsForExam(exam.id, mistakes) : []),
    [exam, mistakes]
  );

  if (!exam) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center space-y-4">
        <h1 className="text-xl font-bold text-[#032D60] dark:text-white">
          Certification introuvable
        </h1>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0176D3] px-4 py-2 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Retour au catalogue
        </Link>
      </main>
    );
  }

  const scoredPoolCount = exam.questions.filter((q) => !q.isUnscoredPilot).length;
  const pilotPoolCount = exam.questions.filter((q) => q.isUnscoredPilot).length;

  const estimatedQuestionsCount = useMemo(() => {
    if (mode === 'mock') {
      return scoredPoolCount + (includeUnscoredPilots ? pilotPoolCount : 0);
    }
    const allowedDomains =
      selectedDomainIds.length > 0 ? new Set(selectedDomainIds) : new Set(exam.domains.map((d) => d.id));
    let pool = exam.questions.filter((q) => {
      if (!allowedDomains.has(q.domainId)) return false;
      if (!includeUnscoredPilots && q.isUnscoredPilot) return false;
      return true;
    });
    if (mistakesOnly) {
      const mSet = new Set(mistakeIds);
      pool = pool.filter((q) => mSet.has(q.id));
    }
    if (questionLimit !== 'all') {
      return Math.min(questionLimit, pool.length);
    }
    return pool.length;
  }, [exam, mode, includeUnscoredPilots, selectedDomainIds, questionLimit, mistakesOnly, mistakeIds, scoredPoolCount, pilotPoolCount]);

  const estimatedMinutes =
    mode === 'mock'
      ? exam.durationMinutes
      : Math.max(5, Math.round(estimatedQuestionsCount * (exam.durationMinutes / Math.max(1, exam.scoredQuestionCount))));

  const toggleDomain = (domainId: string) => {
    setSelectedDomainIds((prev) =>
      prev.includes(domainId)
        ? prev.length > 1
          ? prev.filter((id) => id !== domainId)
          : prev
        : [...prev, domainId]
    );
  };

  const handleLaunch = () => {
    if (estimatedQuestionsCount === 0) return;
    startSession({
      examId: exam.id,
      mode,
      language,
      includeUnscoredPilots,
      showDomainBadgeInMock,
      selectedDomainIds,
      questionLimit,
      mistakesOnly: mode === 'targeted' && mistakesOnly,
      shuffleQuestions: true,
      shuffleOptions: true,
    });
    navigate(`/exam/${exam.id}/session`);
  };

  const crashVideo = exam.globalResources.find((r) => r.type === 'video');

  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 space-y-6">
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0176D3] dark:text-[#60A5FA] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Retour au catalogue
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-2.5">
          <span
            className="rounded-lg px-2.5 py-1 text-xs font-bold text-white"
            style={{ backgroundColor: exam.badgeColor }}
          >
            {exam.shortCode}
          </span>
          <span className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
            {exam.release} · Seuil {exam.passingScorePercent} % · {exam.durationMinutes} min
          </span>
        </div>
        <h1 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-[#032D60] dark:text-white">
          {exam.title}
        </h1>
        <p className="mt-1 text-sm text-[#475569] dark:text-[#94A3B8]">
          Public cible : {exam.audience}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left configuration column */}
        <div className="lg:col-span-2 space-y-6">
          {/* 1. Mode selection */}
          <section className="rounded-2xl border border-[#E2E8F0] dark:border-[#26354D] bg-white dark:bg-[#111B2E] p-5 sm:p-6 shadow-sm space-y-4">
            <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#032D60] dark:text-white">
              <Sliders className="h-4 w-4 text-[#0176D3]" /> 1. Mode de session
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {(
                [
                  {
                    id: 'mock',
                    title: 'Examen blanc réel',
                    desc: 'Chronométré, aucune correction avant la fin, mélange et pondération respectés.',
                    icon: Timer,
                  },
                  {
                    id: 'practice',
                    title: 'Entraînement guidé',
                    desc: 'Correction immédiate à chaque question + explication et pause autorisée.',
                    icon: BookOpen,
                  },
                  {
                    id: 'targeted',
                    title: 'Session ciblée',
                    desc: 'Travaillez vos domaines faibles ou votre Boîte à erreurs.',
                    icon: Target,
                  },
                ] as const
              ).map((item) => {
                const active = mode === item.id;
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setMode(item.id);
                      if (item.id !== 'targeted') setMistakesOnly(false);
                    }}
                    className={`flex flex-col items-start rounded-xl border p-4 text-left transition-all cursor-pointer ${
                      active
                        ? 'border-[#0176D3] bg-[#0176D3]/8 dark:bg-[#0176D3]/20 ring-1 ring-[#0176D3]/30'
                        : 'border-[#E2E8F0] dark:border-[#26354D] bg-[#F8FAFC] dark:bg-[#0B1220] hover:border-[#94A3B8]'
                    }`}
                  >
                    <Icon
                      className={`h-5 w-5 ${
                        active ? 'text-[#0176D3] dark:text-[#60A5FA]' : 'text-[#64748B]'
                      }`}
                    />
                    <span className="mt-2.5 text-sm font-bold text-[#0F172A] dark:text-white">
                      {item.title}
                    </span>
                    <span className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                      {item.desc}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 2. Language toggle */}
          <section className="rounded-2xl border border-[#E2E8F0] dark:border-[#26354D] bg-white dark:bg-[#111B2E] p-5 sm:p-6 shadow-sm space-y-4">
            <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#032D60] dark:text-white">
              <Languages className="h-4 w-4 text-[#0176D3]" /> 2. Langue de l’examen
            </h2>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {(
                [
                  { id: 'en', label: 'EN (examen réel)', sub: 'Conditions officielles' },
                  { id: 'fr', label: 'FR (français)', sub: 'Traduction intégrale' },
                  { id: 'bilingual', label: 'Bilingue EN + aide FR', sub: 'Bouton dépliable' },
                ] as { id: LanguageMode; label: string; sub: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLanguage(opt.id)}
                  className={`rounded-xl border px-3.5 py-3 text-left transition-all cursor-pointer ${
                    language === opt.id
                      ? 'border-[#0176D3] bg-[#0176D3] text-white'
                      : 'border-[#E2E8F0] dark:border-[#26354D] bg-[#F8FAFC] dark:bg-[#0B1220] text-[#0F172A] dark:text-white hover:border-[#0176D3]'
                  }`}
                >
                  <div className="text-xs sm:text-sm font-bold">{opt.label}</div>
                  <div
                    className={`text-[11px] ${
                      language === opt.id ? 'text-white/80' : 'text-[#64748B] dark:text-[#94A3B8]'
                    }`}
                  >
                    {opt.sub}
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* 3. Contextual options */}
          <section className="rounded-2xl border border-[#E2E8F0] dark:border-[#26354D] bg-white dark:bg-[#111B2E] p-5 sm:p-6 shadow-sm space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#032D60] dark:text-white">
              3. Paramètres avancés
            </h2>

            {pilotPoolCount > 0 && (
              <label className="flex items-start justify-between gap-4 rounded-xl bg-[#F8FAFC] dark:bg-[#0B1220] p-3.5 border border-[#E2E8F0] dark:border-[#26354D] cursor-pointer">
                <div>
                  <div className="text-sm font-semibold text-[#0F172A] dark:text-white">
                    Inclure les questions pilotes non notées (+{pilotPoolCount})
                  </div>
                  <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                    Reproduit le vrai examen Salesforce : ces questions ne comptent pas dans le score final.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={includeUnscoredPilots}
                  onChange={(e) => setIncludeUnscoredPilots(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#0176D3]"
                />
              </label>
            )}

            {mode === 'mock' && (
              <label className="flex items-start justify-between gap-4 rounded-xl bg-[#F8FAFC] dark:bg-[#0B1220] p-3.5 border border-[#E2E8F0] dark:border-[#26354D] cursor-pointer">
                <div>
                  <div className="text-sm font-semibold text-[#0F172A] dark:text-white">
                    Afficher le badge du domaine pendant l’examen blanc
                  </div>
                  <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                    Désactivé par défaut pour reproduire fidèlement la plateforme Webassessor / OnVUE.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={showDomainBadgeInMock}
                  onChange={(e) => setShowDomainBadgeInMock(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#0176D3]"
                />
              </label>
            )}

            {mode !== 'mock' && (
              <>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#334155] dark:text-[#CBD5E1]">
                      Filtrer par domaine(s)
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedDomainIds(exam.domains.map((d) => d.id))}
                      className="text-xs font-medium text-[#0176D3] hover:underline cursor-pointer"
                    >
                      Tout sélectionner
                    </button>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {exam.domains.map((dom) => {
                      const checked = selectedDomainIds.includes(dom.id);
                      const histScore = weakScores[dom.id];
                      const isWeak = histScore !== undefined && histScore < exam.passingScorePercent;
                      return (
                        <button
                          key={dom.id}
                          type="button"
                          onClick={() => toggleDomain(dom.id)}
                          className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                            checked
                              ? 'border-[#0176D3] bg-[#0176D3]/8 dark:bg-[#0176D3]/20'
                              : 'border-[#E2E8F0] dark:border-[#26354D] bg-white dark:bg-[#0B1220]'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                                checked
                                  ? 'border-[#0176D3] bg-[#0176D3] text-white'
                                  : 'border-[#94A3B8]'
                              }`}
                            >
                              {checked && <Check className="h-3 w-3" strokeWidth={3} />}
                            </span>
                            <span className="truncate font-medium text-[#0F172A] dark:text-white">
                              {dom.shortName}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0 font-mono-tabular">
                            {isWeak && (
                              <span className="rounded bg-[#BA0517]/10 px-1.5 py-0.5 text-[10px] font-bold text-[#BA0517] dark:text-[#FCA5A5]">
                                {histScore}%
                              </span>
                            )}
                            <span className="text-[#64748B] dark:text-[#94A3B8]">{dom.weightPercent}%</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-[#334155] dark:text-[#CBD5E1] mr-1">
                    Nombre de questions :
                  </span>
                  {([10, 20, 40, 'all'] as (number | 'all')[]).map((val) => (
                    <button
                      key={String(val)}
                      type="button"
                      onClick={() => setQuestionLimit(val)}
                      className={`font-mono-tabular rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                        questionLimit === val
                          ? 'border-[#0176D3] bg-[#0176D3] text-white'
                          : 'border-[#E2E8F0] dark:border-[#26354D] bg-[#F8FAFC] dark:bg-[#0B1220] text-[#334155] dark:text-[#CBD5E1]'
                      }`}
                    >
                      {val === 'all' ? 'Toutes' : val}
                    </button>
                  ))}
                </div>

                {mode === 'targeted' && (
                  <label className="flex items-start justify-between gap-4 rounded-xl bg-[#DD7A01]/10 border border-[#DD7A01]/30 p-3.5 cursor-pointer">
                    <div>
                      <div className="text-sm font-semibold text-[#92400E] dark:text-[#FDE68A]">
                        Mode « Boîte à erreurs » ({mistakeIds.length} question(s) active(s))
                      </div>
                      <p className="text-xs text-[#92400E]/80 dark:text-[#FDE68A]/80">
                        Cible uniquement les questions déjà ratées ou marquées Hésitant / Au hasard (non encore maîtrisées 2 fois de suite).
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={mistakesOnly}
                      disabled={mistakeIds.length === 0}
                      onChange={(e) => setMistakesOnly(e.target.checked)}
                      className="mt-1 h-4 w-4 accent-[#DD7A01]"
                    />
                  </label>
                )}
              </>
            )}
          </section>
        </div>

        {/* Right summary & official resources */}
        <aside className="space-y-5">
          <div className="rounded-2xl border border-[#E2E8F0] dark:border-[#26354D] bg-white dark:bg-[#111B2E] p-5 sm:p-6 shadow-sm space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#032D60] dark:text-white">
              Résumé de session
            </h2>

            <dl className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <dt className="text-[#64748B] dark:text-[#94A3B8]">Questions</dt>
                <dd className="font-mono-tabular font-bold text-[#0F172A] dark:text-white">
                  {estimatedQuestionsCount}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#64748B] dark:text-[#94A3B8]">Durée allouée</dt>
                <dd className="font-mono-tabular font-bold text-[#0F172A] dark:text-white flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-[#0176D3]" />
                  {estimatedMinutes} min
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#64748B] dark:text-[#94A3B8]">Rythme cible</dt>
                <dd className="font-mono-tabular font-semibold text-[#0F172A] dark:text-white">
                  ~1 min 45 s / Q
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#64748B] dark:text-[#94A3B8]">Score de passage</dt>
                <dd className="font-mono-tabular font-bold text-[#2E8445] dark:text-[#6EE7B7]">
                  {exam.passingScorePercent} %
                </dd>
              </div>
            </dl>

            {estimatedQuestionsCount === 0 && (
              <div className="flex items-start gap-2 rounded-xl bg-[#BA0517]/10 p-3 text-xs text-[#BA0517] dark:text-[#FCA5A5]">
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                Aucune question ne correspond à ces filtres.
              </div>
            )}

            <button
              type="button"
              onClick={handleLaunch}
              disabled={estimatedQuestionsCount === 0}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0176D3] py-3 text-sm font-bold text-white shadow-sm hover:bg-[#014486] disabled:opacity-40 transition-colors cursor-pointer"
            >
              <Play className="h-4 w-4 fill-current" />
              Lancer la session
            </button>
          </div>

          {/* Official links */}
          <div className="rounded-2xl border border-[#E2E8F0] dark:border-[#26354D] bg-white dark:bg-[#111B2E] p-5 shadow-sm space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#475569] dark:text-[#94A3B8]">
              Ressources officielles
            </h3>
            <ul className="space-y-2 text-xs">
              {exam.globalResources.map((res) => (
                <li key={res.id}>
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-lg border border-[#E2E8F0] dark:border-[#26354D] px-3 py-2 text-[#334155] dark:text-[#CBD5E1] hover:border-[#0176D3] hover:text-[#0176D3] transition-colors"
                  >
                    <span className="truncate font-medium">{res.title}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </li>
              ))}
            </ul>

            {crashVideo?.chapters && crashVideo.chapters.length > 0 && (
              <div className="pt-2 border-t border-[#E2E8F0] dark:border-[#26354D]">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#BA0517] dark:text-[#FCA5A5] mb-2">
                  <Video className="h-3.5 w-3.5" /> Chapitres vidéo CloudQualified
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {crashVideo.chapters.map((ch) => (
                    <a
                      key={ch.timestamp}
                      href={buildVideoUrlWithTimestamp(crashVideo.url, ch.timestamp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-md bg-[#F1F5F9] dark:bg-[#1A2740] px-2 py-1 text-[10px] font-medium text-[#334155] dark:text-[#CBD5E1] hover:bg-[#0176D3] hover:text-white transition-colors"
                    >
                      <span className="font-mono-tabular font-bold">{ch.timestamp}</span> {ch.label.split('—')[0]}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
}
