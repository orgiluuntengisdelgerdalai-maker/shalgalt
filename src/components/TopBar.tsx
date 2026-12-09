import React from 'react';
import { Moon, Sun, FileText, Trophy, ListChecks } from 'lucide-react';

export type ActiveView = 'questions' | 'leaderboard';

interface TopBarProps {
  activeView: ActiveView;
  onNavigate: (view: ActiveView) => void;
  onResetExam: () => void;
  hasPlayer: boolean;
  isDark: boolean;
  onToggleTheme: () => void;
  answeredCount: number;
  totalQuestions: number;
  onOpenQuestionSheet: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeView,
  onNavigate,
  onResetExam,
  hasPlayer,
  isDark,
  onToggleTheme,
  answeredCount,
  totalQuestions,
  onOpenQuestionSheet,
}) => {
  return (
    <>
      <header className="md:sticky md:top-0 z-30 bg-[#F8FAFC]/95 dark:bg-[#0B1120]/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 md:h-16 flex items-center justify-between gap-3 sm:gap-8">
          <button
            type="button"
            onClick={() => onNavigate('questions')}
            className="font-editorial text-base sm:text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0 cursor-pointer hover:text-[#1E40AF] dark:hover:text-blue-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] dark:focus-visible:ring-blue-500 rounded-sm min-h-[44px] flex items-center"
          >
            Монголын Түүх
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Үндсэн цэс" className="hidden md:flex items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('questions')}
              className={`text-sm font-medium py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] dark:focus-visible:ring-blue-500 ${
                activeView === 'questions'
                  ? 'border-[#1E40AF] dark:border-blue-400 text-slate-900 dark:text-slate-100 font-semibold'
                  : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              Асуултууд
            </button>
            <button
              type="button"
              onClick={() => onNavigate('leaderboard')}
              className={`text-sm font-medium py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] dark:focus-visible:ring-blue-500 ${
                activeView === 'leaderboard'
                  ? 'border-[#1E40AF] dark:border-blue-400 text-slate-900 dark:text-slate-100 font-semibold'
                  : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              Онооны самбар
            </button>
          </nav>

          <div className="shrink-0 flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Өдрийн горим руу шилжих' : 'Шөнийн горим асаах'}
              title={isDark ? 'Өдрийн горим' : 'Шөнийн горим'}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] dark:focus-visible:ring-blue-500"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-amber-400" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700" aria-hidden="true" />
              )}
            </button>

            {hasPlayer ? (
              <button
                type="button"
                onClick={onResetExam}
                className="min-h-[44px] px-3.5 sm:px-4 text-xs font-semibold text-white bg-[#1E40AF] dark:bg-blue-600 rounded-lg hover:bg-[#1E3A8A] dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] dark:focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B1120]"
              >
                Шинэ шалгалт
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate(activeView === 'leaderboard' ? 'questions' : 'leaderboard')}
                className="hidden md:inline-flex items-center min-h-[44px] px-4 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {activeView === 'leaderboard' ? 'Шалгалт өгөх' : 'Онооны самбар'}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Bottom Thumb Navigation Bar */}
      <nav
        aria-label="Гар утасны цэс"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#F8FAFC]/95 dark:bg-[#0B1120]/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 pb-[env(safe-area-inset-bottom)]"
      >
        <div
          className={`grid ${
            hasPlayer ? 'grid-cols-3' : 'grid-cols-2'
          } items-center h-14`}
        >
          <button
            type="button"
            onClick={() => onNavigate('questions')}
            className={`h-full flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
              activeView === 'questions'
                ? 'text-[#1E40AF] dark:text-blue-400 font-semibold'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <FileText className="w-5 h-5" aria-hidden="true" />
            <span className="text-[11px] leading-none">Асуултууд</span>
          </button>

          {hasPlayer && (
            <button
              type="button"
              onClick={onOpenQuestionSheet}
              className="h-full flex flex-col items-center justify-center gap-0.5 text-slate-700 dark:text-slate-200 hover:text-[#1E40AF] dark:hover:text-blue-400 transition-colors cursor-pointer"
            >
              <ListChecks className="w-5 h-5 text-[#1E40AF] dark:text-blue-400" aria-hidden="true" />
              <span className="text-[11px] leading-none font-mono tabular-nums font-semibold">
                Жагсаалт ({answeredCount}/{totalQuestions})
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onNavigate('leaderboard')}
            className={`h-full flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
              activeView === 'leaderboard'
                ? 'text-[#1E40AF] dark:text-blue-400 font-semibold'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <Trophy className="w-5 h-5" aria-hidden="true" />
            <span className="text-[11px] leading-none">Онооны самбар</span>
          </button>
        </div>
      </nav>
    </>
  );
};
