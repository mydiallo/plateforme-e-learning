import { AlertCircle, CheckCircle2, Download, Trash2, Upload, X } from 'lucide-react';
import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { triggerDownload, validateBackupPayload } from '../../utils/storage';

interface BackupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BackupModal({ isOpen, onClose }: BackupModalProps) {
  const { attempts, mistakes, customExams, exportBackupJson, importBackupPayload, clearAllProgress } = useApp();
  const [status, setStatus] = useState<{ type: 'ok' | 'err'; message: string } | null>(null);

  if (!isOpen) return null;

  const handleExport = () => {
    const json = exportBackupJson();
    const today = new Date().toISOString().slice(0, 10);
    triggerDownload(json, `sauvegarde-certifprep-salesforce-${today}.json`, 'application/json');
    setStatus({ type: 'ok', message: 'Sauvegarde JSON exportée avec succès.' });
  };

  const handleFileImport = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      void (async () => {
        try {
          const parsed = JSON.parse(String(reader.result || ''));
          const res = validateBackupPayload(parsed);
          if (!res.valid || !res.payload) {
            setStatus({ type: 'err', message: res.error || 'Sauvegarde invalide.' });
            return;
          }
          const ok = await importBackupPayload(res.payload);
          if (!ok) {
            setStatus({ type: 'err', message: 'Connexion Google requise pour importer une sauvegarde.' });
            return;
          }
          setStatus({
            type: 'ok',
            message: `Restauration réussie : ${res.payload.attempts.length} tentative(s), ${Object.keys(res.payload.mistakes).length} entrée(s) boîte à erreurs et ${res.payload.customExams.length} certif(s) importée(s).`,
          });
        } catch (err) {
          setStatus({ type: 'err', message: `JSON illisible : ${(err as Error).message}` });
        }
      })();
    };
    reader.readAsText(file, 'utf-8');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#032D60]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#E2E8F0] dark:border-[#26354D] bg-white dark:bg-[#111B2E] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] dark:border-[#26354D] px-6 py-4">
          <h2 className="text-lg font-bold text-[#032D60] dark:text-white">
            Sauvegarde & Synchronisation
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F1F5F9] dark:hover:bg-[#1A2740] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#1A2740] p-3 border border-[#E2E8F0] dark:border-[#26354D]">
              <div className="font-mono-tabular text-xl font-bold text-[#0176D3] dark:text-[#60A5FA]">
                {attempts.length}
              </div>
              <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">Tentatives</div>
            </div>
            <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#1A2740] p-3 border border-[#E2E8F0] dark:border-[#26354D]">
              <div className="font-mono-tabular text-xl font-bold text-[#DD7A01]">
                {Object.values(mistakes).filter((m) => !m.mastered).length}
              </div>
              <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">Erreurs actives</div>
            </div>
            <div className="rounded-xl bg-[#F8FAFC] dark:bg-[#1A2740] p-3 border border-[#E2E8F0] dark:border-[#26354D]">
              <div className="font-mono-tabular text-xl font-bold text-[#032D60] dark:text-white">
                {customExams.length}
              </div>
              <div className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">Certifs importées</div>
            </div>
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={handleExport}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0176D3] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#014486] cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Exporter ma progression en JSON
            </button>

            <label className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#1A2740] px-4 py-2.5 text-sm font-semibold text-[#0F172A] dark:text-white hover:bg-[#F8FAFC] cursor-pointer">
              <Upload className="h-4 w-4" />
              Importer une sauvegarde JSON
              <input
                type="file"
                accept=".json,application/json"
                className="hidden"
                onChange={(e) => handleFileImport(e.target.files?.[0])}
              />
            </label>
          </div>

          {status && (
            <div
              className={`flex items-start gap-2 rounded-xl p-3 text-xs ${
                status.type === 'ok'
                  ? 'bg-[#2E8445]/10 text-[#2E8445] dark:text-[#6EE7B7]'
                  : 'bg-[#BA0517]/10 text-[#BA0517] dark:text-[#FCA5A5]'
              }`}
            >
              {status.type === 'ok' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              )}
              <span>{status.message}</span>
            </div>
          )}

          <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#26354D] flex items-center justify-between">
            <span className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">
              Synchronisé automatiquement avec votre compte Google.
            </span>
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Réinitialiser tout l’historique et la boîte à erreurs ?')) {
                  void clearAllProgress();
                  setStatus({ type: 'ok', message: 'Historique réinitialisé.' });
                }
              }}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#BA0517] hover:underline cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" /> Réinitialiser
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
