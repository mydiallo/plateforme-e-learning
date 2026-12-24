import { TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ProgressionChart } from '../components/history/ProgressionChart';
import { AttemptCard } from '../components/history/AttemptCard';
import { MistakeBoxPanel } from '../components/history/MistakeBoxPanel';

export function HistoryPage() {
  const navigate = useNavigate();
  const { exams, attempts, mistakes, startSession } = useApp();
  const [selectedExamId, setSelectedExamId] = useState<string>('all');

  const filteredAttempts =
    selectedExamId === 'all'
      ? attempts
      : attempts.filter((a) => a.examId === selectedExamId);

  const selectedExam = exams.find((e) => e.id === selectedExamId);
  const passingThreshold = selectedExam?.passingScorePercent ?? 65;

  const handleReplayMistakes = (examId: string, questionIds: string[]) => {
    const exam = exams.find((e) => e.id === examId);
    if (!exam || questionIds.length === 0) return;
    startSession({
      examId,
      mode: 'targeted',
      language: 'bilingual',
      includeUnscoredPilots: true,
      showDomainBadgeInMock: true,
      selectedDomainIds: exam.domains.map((d) => d.id),
      questionLimit: 'all',
      mistakesOnly: false,
      specificQuestionIds: questionIds,
      shuffleQuestions: true,
      shuffleOptions: true,
    });
    navigate(`/exam/${examId}/session`);
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#032D60] dark:text-white">
            Historique & Progression
          </h1>
          <p className="mt-1 text-sm text-[#475569] dark:text-[#94A3B8]">
            Suivez l’évolution de vos scores et retravaillez vos erreurs jusqu’à la maîtrise (2 réussites sûres consécutives).
          </p>
        </div>

        <select
          value={selectedExamId}
          onChange={(e) => setSelectedExamId(e.target.value)}
          aria-label="Filtrer par certification"
          className="rounded-xl border border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#111B2E] px-3.5 py-2 text-sm font-medium text-[#0F172A] dark:text-white"
        >
          <option value="all">Toutes les certifications</option>
          {exams.map((e) => (
            <option key={e.id} value={e.id}>
              {e.title} ({e.shortCode})
            </option>
          ))}
        </select>
      </div>

      {/* Progression Line Chart */}
      <section className="rounded-2xl border border-[#E2E8F0] dark:border-[#26354D] bg-white dark:bg-[#111B2E] p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-[#0176D3]" />
          <h2 className="text-lg font-bold text-[#032D60] dark:text-white">
            Courbe d’évolution des scores
          </h2>
        </div>
        <ProgressionChart
          attempts={filteredAttempts}
          passingScorePercent={passingThreshold}
        />
      </section>

      {/* Mistake Box */}
      <MistakeBoxPanel
        records={Object.values(mistakes).filter((m) =>
          selectedExamId === 'all' ? true : m.examId === selectedExamId
        )}
        exams={exams}
        onReplayExamMistakes={handleReplayMistakes}
      />

      {/* Attempts gallery */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-[#032D60] dark:text-white">
          Tentatives enregistrées ({filteredAttempts.length})
        </h2>

        {filteredAttempts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#CBD5E1] dark:border-[#334155] bg-white dark:bg-[#111B2E] p-10 text-center text-sm text-[#64748B] dark:text-[#94A3B8]">
            Aucune tentative enregistrée pour ce filtre.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredAttempts.map((attempt) => (
              <AttemptCard key={attempt.id} attempt={attempt} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
