import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { HubPage } from './pages/HubPage';
import { SessionSetupPage } from './pages/SessionSetupPage';
import { ExamSimulatorPage } from './pages/ExamSimulatorPage';
import { ResultsPage } from './pages/ResultsPage';
import { HistoryPage } from './pages/HistoryPage';

function AppShell() {
  const location = useLocation();
  const isExamSession = /^\/exam\/[^/]+\/session/.test(location.pathname);

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B1220] text-[#0F172A] dark:text-[#F1F5F9] transition-colors">
      {!isExamSession && <Navbar />}
      <Routes>
        <Route path="/" element={<HubPage />} />
        <Route path="/exam/:examId/setup" element={<SessionSetupPage />} />
        <Route path="/exam/:examId/session" element={<ExamSimulatorPage />} />
        <Route path="/results/:attemptId" element={<ResultsPage />} />
        <Route path="/historique" element={<HistoryPage />} />
        <Route path="*" element={<HubPage />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </AppProvider>
  );
}
