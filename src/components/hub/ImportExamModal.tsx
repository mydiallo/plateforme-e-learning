import { AlertCircle, CheckCircle2, Download, FileSpreadsheet, FileJson, Upload, X } from 'lucide-react';
import { useState } from 'react';
import type { ExamDefinition } from '../../types/exam';
import {
  downloadSampleCsvTemplate,
  downloadSampleJsonTemplate,
  parseImportInput,
  type ImportValidationResult,
} from '../../utils/importer';

interface ImportExamModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImport: (exam: ExamDefinition) => void;
}

export function ImportExamModal({ isOpen, onClose, onImport }: ImportExamModalProps) {
  const [rawText, setRawText] = useState('');
  const [metaTitle, setMetaTitle] = useState('');
  const [metaCode, setMetaCode] = useState('');
  const [metaPass, setMetaPass] = useState(65);
  const [validation, setValidation] = useState<ImportValidationResult | null>(null);

  if (!isOpen) return null;

  const handleFileUpload = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result || '');
      setRawText(content);
      const result = parseImportInput(content, {
        title: metaTitle || file.name.replace(/\.(json|csv)$/i, ''),
        shortCode: metaCode || undefined,
        passingScorePercent: metaPass,
      });
      setValidation(result);
    };
    reader.readAsText(file, 'utf-8');
  };

  const handleValidate = () => {
    const result = parseImportInput(rawText, {
      title: metaTitle || undefined,
      shortCode: metaCode || undefined,
      passingScorePercent: metaPass,
    });
    setValidation(result);
  };

  const handleConfirm = () => {
    if (validation?.valid && validation.exam) {
      onImport(validation.exam);
      setRawText('');
      setValidation(null);
      setMetaTitle('');
      setMetaCode('');
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#032D60]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="import-modal-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] dark:border-[#26354D] bg-white dark:bg-[#111B2E] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] dark:border-[#26354D] px-6 py-4">
          <div>
            <h2 id="import-modal-title" className="text-lg font-bold text-[#032D60] dark:text-white">
              Importer une certification (JSON / CSV)
            </h2>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
              Compatible avec vos packs NotebookLM, Excel ou exports JSON sans toucher au code.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F1F5F9] dark:hover:bg-[#1A2740] cursor-pointer"
            aria-label="Fermer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* Templates download */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#F8FAFC] dark:bg-[#1A2740] p-3.5 border border-[#E2E8F0] dark:border-[#26354D]">
            <span className="text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
              Besoin d’un gabarit prêt à l’emploi ?
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={downloadSampleJsonTemplate}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111B2E] px-3 py-1.5 text-xs font-semibold text-[#0176D3] dark:text-[#60A5FA] hover:bg-[#F1F5F9] dark:hover:bg-[#1A2740] cursor-pointer"
              >
                <FileJson className="h-3.5 w-3.5" /> Modèle JSON <Download className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={downloadSampleCsvTemplate}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#334155] bg-white dark:bg-[#111B2E] px-3 py-1.5 text-xs font-semibold text-[#2E8445] dark:text-[#6EE7B7] hover:bg-[#F1F5F9] dark:hover:bg-[#1A2740] cursor-pointer"
              >
                <FileSpreadsheet className="h-3.5 w-3.5" /> Modèle CSV <Download className="h-3 w-3" />
              </button>
            </div>
          </div>

          {/* Optional metadata for CSV */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#475569] dark:text-[#94A3B8] mb-1">
                Titre (si CSV)
              </label>
              <input
                type="text"
                value={metaTitle}
                onChange={(e) => setMetaTitle(e.target.value)}
                placeholder="Ex. Platform Developer I"
                className="w-full rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#0B1220] px-3 py-2 text-xs text-[#0F172A] dark:text-white"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#475569] dark:text-[#94A3B8] mb-1">
                Code court (si CSV)
              </label>
              <input
                type="text"
                value={metaCode}
                onChange={(e) => setMetaCode(e.target.value)}
                placeholder="Ex. PDI"
                className="w-full rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#0B1220] px-3 py-2 text-xs text-[#0F172A] dark:text-white"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wide text-[#475569] dark:text-[#94A3B8] mb-1">
                Seuil % (si CSV)
              </label>
              <input
                type="number"
                min={1}
                max={100}
                value={metaPass}
                onChange={(e) => setMetaPass(Number(e.target.value) || 65)}
                className="w-full rounded-lg border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#0B1220] px-3 py-2 text-xs text-[#0F172A] dark:text-white font-mono-tabular"
              />
            </div>
          </div>

          {/* File picker */}
          <label className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#CBD5E1] dark:border-[#334155] bg-[#F8FAFC] dark:bg-[#0B1220] px-4 py-6 text-center cursor-pointer hover:border-[#0176D3] transition-colors">
            <Upload className="h-7 w-7 text-[#0176D3]" />
            <span className="mt-2 text-sm font-semibold text-[#0F172A] dark:text-white">
              Sélectionner un fichier .json ou .csv
            </span>
            <span className="mt-0.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
              ou collez directement le contenu ci-dessous
            </span>
            <input
              type="file"
              accept=".json,.csv,text/csv,application/json"
              className="hidden"
              onChange={(e) => handleFileUpload(e.target.files?.[0])}
            />
          </label>

          {/* Raw text editor */}
          <div>
            <label className="block text-xs font-semibold text-[#334155] dark:text-[#CBD5E1] mb-1.5">
              Contenu JSON ou CSV
            </label>
            <textarea
              value={rawText}
              onChange={(e) => {
                setRawText(e.target.value);
                setValidation(null);
              }}
              rows={6}
              placeholder='Collez votre JSON ExamDefinition ou vos lignes CSV...'
              className="w-full rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#0B1220] p-3 font-mono-tabular text-xs text-[#0F172A] dark:text-white"
            />
          </div>

          {/* Validation feedback */}
          {validation && (
            <div
              className={`rounded-xl border p-4 text-xs space-y-2 ${
                validation.valid
                  ? 'border-[#2E8445]/30 bg-[#2E8445]/5 text-[#1E5631] dark:text-[#A7F3D0]'
                  : 'border-[#BA0517]/30 bg-[#BA0517]/5 text-[#8B000E] dark:text-[#FECACA]'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-sm">
                {validation.valid ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-[#2E8445]" />
                    Schéma valide — Prêt à importer !
                  </>
                ) : (
                  <>
                    <AlertCircle className="h-4 w-4 text-[#BA0517]" />
                    {validation.errors.length} erreur(s) détectée(s)
                  </>
                )}
              </div>

              {validation.errors.length > 0 && (
                <ul className="list-disc pl-5 space-y-1">
                  {validation.errors.map((err, i) => (
                    <li key={i}>{err}</li>
                  ))}
                </ul>
              )}

              {validation.warnings.length > 0 && (
                <ul className="list-disc pl-5 space-y-1 text-[#B45309] dark:text-[#FBBF24]">
                  {validation.warnings.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              )}

              {validation.valid && validation.exam && (
                <div className="mt-2 rounded-lg bg-white/80 dark:bg-[#111B2E] p-3 border border-[#E2E8F0] dark:border-[#26354D] text-[#0F172A] dark:text-white space-y-1">
                  <div className="font-bold">
                    {validation.exam.title} ({validation.exam.shortCode})
                  </div>
                  <div className="text-[#475569] dark:text-[#94A3B8]">
                    {validation.exam.questions.length} question(s) · {validation.exam.domains.length} domaine(s) · Seuil {validation.exam.passingScorePercent} % · {validation.exam.durationMinutes} min
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {validation.exam.domains.map((d) => (
                      <span
                        key={d.id}
                        className="rounded bg-[#F1F5F9] dark:bg-[#1A2740] px-2 py-0.5 text-[11px] font-medium"
                      >
                        {d.name} ({d.weightPercent}%)
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-[#E2E8F0] dark:border-[#26354D] bg-[#F8FAFC] dark:bg-[#0B1220] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#111B2E] px-4 py-2 text-sm font-medium text-[#334155] dark:text-[#CBD5E1] hover:bg-[#F1F5F9] cursor-pointer"
          >
            Annuler
          </button>
          <button
            type="button"
            onClick={handleValidate}
            disabled={!rawText.trim()}
            className="rounded-xl border border-[#0176D3] px-4 py-2 text-sm font-semibold text-[#0176D3] dark:text-[#60A5FA] hover:bg-[#0176D3]/10 disabled:opacity-40 cursor-pointer"
          >
            Valider & Prévisualiser
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={!validation?.valid}
            className="rounded-xl bg-[#0176D3] px-4 py-2 text-sm font-semibold text-white hover:bg-[#014486] disabled:opacity-40 cursor-pointer"
          >
            Importer la certification
          </button>
        </div>
      </div>
    </div>
  );
}
