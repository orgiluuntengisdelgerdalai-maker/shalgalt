import React from 'react';
import { CheckCircle2, AlertCircle, RotateCcw, Filter, User } from 'lucide-react';
import { ExamGradeReport, formatDuration } from '../utils/grading';

interface ResultSummaryProps {
  playerName: string;
  report: ExamGradeReport;
  durationSeconds: number;
  onlyIncorrect: boolean;
  onToggleOnlyIncorrect: () => void;
  onResetAll: () => void;
  saveError: string | null;
}

export const ResultSummary: React.FC<ResultSummaryProps> = ({
  playerName,
  report,
  durationSeconds,
  onlyIncorrect,
  onToggleOnlyIncorrect,
  onResetAll,
  saveError,
}) => {
  const isPassing = report.percentage >= 60;
  const missedCount = Object.values(report.questionResults).filter(
    (r) => r.earnedPoints < r.maxPoints
  ).length;

  return (
    <section
      aria-label="Шалгалтын дүн"
      className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-8 space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 text-slate-700 dark:text-slate-200">
              <User className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
              {playerName}
            </span>
            <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
              ·
            </span>
            {isPassing ? (
              <span className="inline-flex items-center gap-1.5 text-[#059669] dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                Тэнцсэн
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-[#D97706] dark:text-amber-400">
                <AlertCircle className="w-4 h-4" aria-hidden="true" />
                Дахин давтах
              </span>
            )}
            <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-500 dark:text-slate-400 font-mono tabular-nums">
              {formatDuration(durationSeconds)}
            </span>
          </div>

          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            Таны оноо:{' '}
            <span className="font-mono tabular-nums text-[#1E40AF] dark:text-blue-400">
              {report.percentage} оноо
            </span>{' '}
            <span className="text-lg sm:text-xl font-normal text-slate-500 dark:text-slate-400 font-mono tabular-nums">
              / 100
            </span>
          </h2>

          <p className="text-sm text-slate-600 dark:text-slate-300">
            Үнэлгээ:{' '}
            <strong className="text-slate-900 dark:text-slate-100">
              {report.letterGrade} — {report.gradeLabel}
            </strong>{' '}
            <span className="text-slate-500 dark:text-slate-400 font-mono tabular-nums">
              ({report.totalEarned}/{report.totalMax} зөв онооноос 100%-д хөрвүүлэв)
            </span>
            .
            {saveError
              ? ` Оноо хадгалахад алдаа гарлаа: ${saveError}`
              : ' Таны оноо онооны самбарт бүртгэгдлээ.'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
          {missedCount > 0 && (
            <button
              type="button"
              onClick={onToggleOnlyIncorrect}
              className={`min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                onlyIncorrect
                  ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 border-slate-900 dark:border-slate-100'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
              }`}
            >
              <Filter className="w-3.5 h-3.5" aria-hidden="true" />
              {onlyIncorrect ? 'Бүх асуултыг харах' : `Алдсан асуулт (${missedCount})`}
            </button>
          )}
          <button
            type="button"
            onClick={onResetAll}
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1E40AF] dark:bg-blue-600 rounded-xl hover:bg-[#1E3A8A] dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Шинээр шалгалт өгөх
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
        {report.sectionSummaries.map((sec) => {
          const pct = sec.maxPoints > 0 ? Math.round((sec.earnedPoints / sec.maxPoints) * 100) : 0;
          return (
            <div
              key={sec.sectionId}
              className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 space-y-1"
            >
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-slate-700 dark:text-slate-200">{sec.roman} хэсэг</span>
                <span className="font-mono tabular-nums">
                  {sec.earnedPoints}/{sec.maxPoints}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 truncate" title={sec.title}>
                {sec.title}
              </p>
              <p className="text-base font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100">
                {pct} оноо
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
