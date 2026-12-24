import { Database, Plus, ShieldCheck, Sparkles, Target, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CertificationCard } from '../components/hub/CertificationCard';
import { ImportExamModal } from '../components/hub/ImportExamModal';
import { BackupModal } from '../components/hub/BackupModal';

export function HubPage() {
  const { exams, attempts, mistakes, addCustomExam, removeCustomExam } = useApp();
  const [importOpen, setImportOpen] = useState(false);
  const [backupOpen, setBackupOpen] = useState(false);

  const activeMistakesCount = Object.values(mistakes).filter((m) => !m.mastered).length;
  const avgScore =
    attempts.length > 0
      ? Math.round(attempts.reduce((sum, a) => sum + a.scorePercent, 0) / attempts.length)
      : null;

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      {/* Hero header */}
      <section className="rounded-2xl border border-[#E2E8F0] dark:border-[#26354D] bg-white dark:bg-[#111B2E] p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#032D60] dark:text-white">
              Catalogue des certifications Salesforce
            </h1>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
              Entraînez-vous dans des conditions proches d’OnVUE / Focus on Force : chronomètre, élimination des distracteurs, niveau de confiance, diagnostic visuel par domaine et export PNG haute résolution.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setImportOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0176D3] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#014486] transition-colors cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Ajouter / Importer (JSON / CSV)
            </button>
            <button
              type="button"
              onClick={() => setBackupOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#1A2740] px-4 py-2.5 text-sm font-semibold text-[#0F172A] dark:text-white hover:bg-[#F8FAFC] dark:hover:bg-[#243452] transition-colors cursor-pointer"
            >
              <Database className="h-4 w-4 text-[#0176D3] dark:text-[#60A5FA]" />
              Sauvegarde JSON
            </button>
          </div>
        </div>

        {/* Compact KPI strip */}
        <div className="mt-6 grid grid-cols-2 gap-3 pt-6 border-t border-[#E2E8F0] dark:border-[#26354D] sm:grid-cols-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0176D3]/10 text-[#0176D3]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <div className="font-mono-tabular text-lg font-bold text-[#032D60] dark:text-white">
                {exams.length}
              </div>
              <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">Certifications</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2E8445]/10 text-[#2E8445]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="font-mono-tabular text-lg font-bold text-[#032D60] dark:text-white">
                {attempts.length}
              </div>
              <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">Sessions terminées</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#032D60]/10 dark:bg-white/10 text-[#032D60] dark:text-white">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <div className="font-mono-tabular text-lg font-bold text-[#032D60] dark:text-white">
                {avgScore !== null ? `${avgScore} %` : '—'}
              </div>
              <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">Score moyen</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DD7A01]/10 text-[#DD7A01]">
              <Target className="h-5 w-5" />
            </div>
            <div>
              <div className="font-mono-tabular text-lg font-bold text-[#032D60] dark:text-white">
                {activeMistakesCount}
              </div>
              <div className="text-xs text-[#64748B] dark:text-[#94A3B8]">Boîte à erreurs</div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Grid */}
      <section aria-label="Certifications disponibles" className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {exams.map((exam) => (
          <CertificationCard
            key={exam.id}
            exam={exam}
            attempts={attempts}
            onDeleteCustom={(id) => {
              if (window.confirm('Supprimer cette certification importée ?')) {
                void removeCustomExam(id);
              }
            }}
          />
        ))}
      </section>

      <ImportExamModal
        isOpen={importOpen}
        onClose={() => setImportOpen(false)}
        onImport={(exam) => {
          void addCustomExam(exam);
        }}
      />

      <BackupModal isOpen={backupOpen} onClose={() => setBackupOpen(false)} />
    </main>
  );
}
