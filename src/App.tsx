import { useEffect, useState } from 'react';
import { ActiveView, TopBar } from './components/TopBar';
import { NameEntryGate } from './components/NameEntryGate';
import { ExamWorkspace } from './components/ExamWorkspace';
import { LeaderboardView } from './components/LeaderboardView';
import {
  ExamGradeReport,
  INITIAL_USER_ANSWERS,
  UserAnswers,
  countAnsweredQuestions,
  gradeExam,
} from './utils/grading';
import { EXAM_QUESTIONS } from './data/examData';
import {
  LeaderboardEntry,
  saveLeaderboardScore,
  subscribeLeaderboard,
} from './services/leaderboardService';

const THEME_STORAGE_KEY = 'mn_history_theme_v1';

function loadInitialDarkTheme(): boolean {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light') return false;
    return true;
  } catch {
    return true;
  }
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(loadInitialDarkTheme);
  const [activeView, setActiveView] = useState<ActiveView>('questions');
  const [playerName, setPlayerName] = useState<string>('');
  const [answers, setAnswers] = useState<UserAnswers>(INITIAL_USER_ANSWERS);
  const [submittedReport, setSubmittedReport] = useState<ExamGradeReport | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [lastSavedEntryId, setLastSavedEntryId] = useState<string | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [questionSheetOpen, setQuestionSheetOpen] = useState(false);

  const [leaderboardEntries, setLeaderboardEntries] = useState<LeaderboardEntry[]>([]);
  const [leaderboardLoading, setLeaderboardLoading] = useState(true);
  const [leaderboardError, setLeaderboardError] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    const unsubscribe = subscribeLeaderboard(
      (entries) => {
        setLeaderboardEntries(entries);
        setLeaderboardLoading(false);
        setLeaderboardError(null);
      },
      (err) => {
        setLeaderboardLoading(false);
        setLeaderboardError(err.message);
      }
    );
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!playerName || submittedReport || activeView !== 'questions') {
      return;
    }
    const id = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [playerName, submittedReport, activeView]);

  const handleStartExam = (name: string) => {
    setPlayerName(name);
    setAnswers(INITIAL_USER_ANSWERS);
    setSubmittedReport(null);
    setSaveError(null);
    setLastSavedEntryId(null);
    setElapsedSeconds(0);
    setQuestionSheetOpen(false);
    setActiveView('questions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitExam = async () => {
    if (!playerName || isSubmitting) return;
    const report = gradeExam(answers);
    setIsSubmitting(true);
    setSaveError(null);

    try {
      const entryId = await saveLeaderboardScore({
        playerName,
        score100: report.percentage,
        letterGrade: report.letterGrade,
        durationSeconds: elapsedSeconds,
      });
      setLastSavedEntryId(entryId);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Хадгалах явцад алдаа гарлаа.');
    } finally {
      setSubmittedReport(report);
      setIsSubmitting(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleResetExam = () => {
    setPlayerName('');
    setAnswers(INITIAL_USER_ANSWERS);
    setSubmittedReport(null);
    setSaveError(null);
    setLastSavedEntryId(null);
    setElapsedSeconds(0);
    setQuestionSheetOpen(false);
    setActiveView('questions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const answeredCount = countAnsweredQuestions(answers);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0B1120] text-[#0F172A] dark:text-slate-100">
      <TopBar
        activeView={activeView}
        onNavigate={(view) => {
          setQuestionSheetOpen(false);
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onResetExam={handleResetExam}
        hasPlayer={Boolean(playerName)}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        answeredCount={answeredCount}
        totalQuestions={EXAM_QUESTIONS.length}
        onOpenQuestionSheet={() => {
          setActiveView('questions');
          setQuestionSheetOpen(true);
        }}
      />

      <main className="flex-1 pb-20 md:pb-8">
        {activeView === 'leaderboard' ? (
          <LeaderboardView
            entries={leaderboardEntries}
            loading={leaderboardLoading}
            error={leaderboardError}
            highlightEntryId={lastSavedEntryId}
          />
        ) : !playerName ? (
          <NameEntryGate
            initialName=""
            onStart={handleStartExam}
            leaderboardEntries={leaderboardEntries}
            leaderboardLoading={leaderboardLoading}
            leaderboardError={leaderboardError}
          />
        ) : (
          <ExamWorkspace
            playerName={playerName}
            answers={answers}
            onChangeAnswers={setAnswers}
            submittedReport={submittedReport}
            isSubmitting={isSubmitting}
            saveError={saveError}
            lastSavedEntryId={lastSavedEntryId}
            leaderboardEntries={leaderboardEntries}
            leaderboardLoading={leaderboardLoading}
            leaderboardError={leaderboardError}
            onSubmitExam={handleSubmitExam}
            onResetExam={handleResetExam}
            elapsedSeconds={elapsedSeconds}
            questionSheetOpen={questionSheetOpen}
            onCloseQuestionSheet={() => setQuestionSheetOpen(false)}
            onOpenQuestionSheet={() => setQuestionSheetOpen(true)}
          />
        )}
      </main>
    </div>
  );
}
