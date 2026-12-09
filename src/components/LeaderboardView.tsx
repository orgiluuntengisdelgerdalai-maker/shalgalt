import React from 'react';
import { Trophy, Clock, AlertCircle, Loader2 } from 'lucide-react';
import { LeaderboardEntry } from '../services/leaderboardService';
import { formatDuration } from '../utils/grading';

interface LeaderboardViewProps {
  entries: LeaderboardEntry[];
  loading: boolean;
  error: string | null;
  highlightEntryId?: string | null;
  compact?: boolean;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({
  entries,
  loading,
  error,
  highlightEntryId,
  compact = false,
}) => {
  return (
    <section
      aria-label="Онооны самбар"
      className={compact ? 'space-y-4' : 'max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6'}
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-1.5 sm:gap-2 pb-3 sm:pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Бүх оролцогчдын нэгдсэн дүн · 100 онооны систем
          </p>
          <h2 className="font-editorial text-xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 mt-1">
            Онооны самбар
          </h2>
        </div>
        <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
          Нийт оролцогч: {entries.length}
        </span>
      </div>

      {error && (
        <div className="bg-[#FEF2F2] dark:bg-rose-950/40 border border-[#FECACA] dark:border-rose-800/70 rounded-xl p-4 flex items-start gap-3 text-sm text-[#991B1B] dark:text-rose-200">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">Онооны самбар ачаалахад алдаа гарлаа</p>
            <p className="text-xs mt-1 text-[#7F1D1D] dark:text-rose-300">{error}</p>
          </div>
        </div>
      )}

      {loading ? (
        <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-8 sm:p-10 flex items-center justify-center gap-2.5 text-sm text-slate-600 dark:text-slate-300">
          <Loader2 className="w-4 h-4 animate-spin text-[#1E40AF] dark:text-blue-400" aria-hidden="true" />
          <span>Онооны самбар уншиж байна...</span>
        </div>
      ) : entries.length === 0 ? (
        <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-8 sm:p-10 text-center space-y-2">
          <Trophy className="w-7 h-7 text-slate-400 dark:text-slate-500 mx-auto" aria-hidden="true" />
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Одоогоор оноо бүртгэгдээгүй байна
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Нэрээ бичээд шалгалтаа дуусгасан анхны оролцогч болоорой.
          </p>
        </div>
      ) : (
        <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
          {/* Mobile List Rows (Zero horizontal scroll) */}
          <div className="sm:hidden divide-y divide-slate-200 dark:divide-slate-800">
            {entries.map((entry, idx) => {
              const rank = idx + 1;
              const isHighlighted = highlightEntryId && entry.id === highlightEntryId;
              return (
                <div
                  key={entry.id}
                  className={`px-4 py-3.5 flex items-center justify-between gap-3 min-h-[60px] ${
                    isHighlighted ? 'bg-[#EFF6FF] dark:bg-blue-950/45' : ''
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`font-mono text-sm tabular-nums w-8 shrink-0 font-bold ${
                        rank === 1
                          ? 'text-[#B45309] dark:text-amber-400'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      #{rank}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {entry.playerName}
                        {isHighlighted && (
                          <span className="ml-1.5 text-xs font-medium text-[#1E40AF] dark:text-blue-400">
                            (Та)
                          </span>
                        )}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mt-0.5 font-mono tabular-nums">
                        <span>Үнэлгээ: {entry.letterGrade}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" aria-hidden="true" />
                          {formatDuration(entry.durationSeconds)}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-base font-bold font-mono tabular-nums text-[#1E40AF] dark:text-blue-400">
                      {entry.score}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">оноо</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop Table */}
          <div className="hidden sm:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <th className="py-3 px-4 w-16">Байр</th>
                  <th className="py-3 px-4">Оролцогчийн нэр</th>
                  <th className="py-3 px-4 text-right">Оноо (100-с)</th>
                  <th className="py-3 px-4 text-center">Үнэлгээ</th>
                  <th className="py-3 px-4 text-right">Хугацаа</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                {entries.map((entry, idx) => {
                  const rank = idx + 1;
                  const isHighlighted = highlightEntryId && entry.id === highlightEntryId;
                  return (
                    <tr
                      key={entry.id}
                      className={
                        isHighlighted
                          ? 'bg-[#EFF6FF] dark:bg-blue-950/45 font-semibold'
                          : 'hover:bg-slate-50/70 dark:hover:bg-slate-800/40'
                      }
                    >
                      <td className="py-3.5 px-4 font-mono tabular-nums text-slate-700 dark:text-slate-300">
                        {rank === 1 ? (
                          <span className="inline-flex items-center gap-1 font-bold text-[#B45309] dark:text-amber-400">
                            #1
                          </span>
                        ) : (
                          `#${rank}`
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-slate-900 dark:text-slate-100">
                        <span>{entry.playerName}</span>
                        {isHighlighted && (
                          <span className="ml-2 text-xs font-medium text-[#1E40AF] dark:text-blue-400">
                            (Таны дүн)
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                        {entry.score} оноо
                      </td>
                      <td className="py-3.5 px-4 text-center font-mono font-semibold text-slate-800 dark:text-slate-200">
                        {entry.letterGrade}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-600 dark:text-slate-400">
                        <span className="inline-flex items-center justify-end gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" aria-hidden="true" />
                          {formatDuration(entry.durationSeconds)}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
};
