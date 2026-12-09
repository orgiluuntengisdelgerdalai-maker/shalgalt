import React from 'react';
import { Moon, Sun } from 'lucide-react';

export type ActiveView = 'questions' | 'leaderboard';

interface TopBarProps {
  activeView: ActiveView;
  onNavigate: (view: ActiveView) => void;
  onResetExam: () => void;
  hasPlayer: boolean;
  isDark: boolean;
  onToggleTheme: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeView,
  onNavigate,
  onResetExam,
  hasPlayer,
  isDark,
  onToggleTheme,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#F8FAFC]/95 dark:bg-[#0B1120]/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        <button
          type="button"
          onClick={() => onNavigate('questions')}
          className="font-editorial text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0 cursor-pointer hover:text-[#1E40AF] dark:hover:text-blue-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] dark:focus-visible:ring-blue-500 rounded-sm"
        >
          Монголын Түүх
        </button>

        <nav aria-label="Үндсэн цэс" className="flex items-center gap-6">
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

        <div className="shrink-0 flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Өдрийн горим руу шилжих' : 'Шөнийн горим асаах'}
            title={isDark ? 'Өдрийн горим' : 'Шөнийн горим'}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] dark:focus-visible:ring-blue-500"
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
              className="px-4 py-2 text-xs font-semibold text-white bg-[#1E40AF] dark:bg-blue-600 rounded-lg hover:bg-[#1E3A8A] dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] dark:focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B1120]"
            >
              Шинэ шалгалт
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate(activeView === 'leaderboard' ? 'questions' : 'leaderboard')}
              className="px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {activeView === 'leaderboard' ? 'Шалгалт өгөх' : 'Онооны самбар'}
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
