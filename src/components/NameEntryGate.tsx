import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { EXAM_QUESTIONS } from '../data/examData';
import { LeaderboardEntry } from '../services/leaderboardService';
import { LeaderboardView } from './LeaderboardView';

interface NameEntryGateProps {
  initialName: string;
  onStart: (playerName: string) => void;
  leaderboardEntries: LeaderboardEntry[];
  leaderboardLoading: boolean;
  leaderboardError: string | null;
}

export const NameEntryGate: React.FC<NameEntryGateProps> = ({
  initialName,
  onStart,
  leaderboardEntries,
  leaderboardLoading,
  leaderboardError,
}) => {
  const [nameInput, setNameInput] = useState(initialName);
  const [errorMsg, setErrorMsg] = useState('');
  const [imgError, setImgError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) {
      setErrorMsg('Шалгалт эхлүүлэхийн өмнө нэрээ бичнэ үү.');
      return;
    }
    if (trimmed.length > 60) {
      setErrorMsg('Нэр 60 тэмдэгтээс хэтрэхгүй байх ёстой.');
      return;
    }
    setErrorMsg('');
    onStart(trimmed);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-5 sm:py-12 space-y-8 sm:space-y-10">
      <section className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-5 sm:p-10 flex flex-col justify-between gap-6 sm:gap-8 order-2 lg:order-1">
          <div className="space-y-2.5 sm:space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>Их Монгол Улсын Түүх</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{EXAM_QUESTIONS.length} асуулт</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">100 оноо</span>
            </div>

            <h1 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-slate-100 leading-tight text-balance">
              Шалгалт эхлүүлэх
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-lg leading-relaxed">
              Нэрээ оруулаад шалгалтдаа орно уу. Шалгалт дуусахад таны оноо 100 онооны системд хөрвүүлэгдэн онооны самбарт бүртгэгдэнэ.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="player-name-input"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                Таны нэр
              </label>
              <input
                id="player-name-input"
                type="text"
                maxLength={60}
                autoComplete="name"
                value={nameInput}
                onChange={(e) => {
                  setNameInput(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Жишээ нь: Бат-Эрдэнэ"
                className="w-full min-h-[48px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 text-base text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#1E40AF] dark:focus:ring-blue-500 focus:border-[#1E40AF] dark:focus:border-blue-500"
              />
              {errorMsg && (
                <p className="text-xs font-medium text-[#DC2626] dark:text-rose-400">{errorMsg}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#1E40AF] dark:bg-blue-600 hover:bg-[#1E3A8A] dark:hover:bg-blue-500 active:scale-[0.99] text-white text-sm font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] dark:focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#111827]"
            >
              <span>Шалгалт руу орох</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </div>

        <div className="lg:col-span-5 relative h-44 sm:h-56 lg:h-auto lg:min-h-full bg-slate-900 order-1 lg:order-2">
          {!imgError ? (
            <img
              src="/src/assets/images/mongol_empire_archive_map_1796819490505.jpg"
              alt="Их Монгол Улсын түүхэн газрын зураг"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-6 bg-gradient-to-br from-slate-800 to-slate-950 text-slate-300 text-sm font-editorial">
              Их Монгол Улс · 1206–1368
            </div>
          )}
        </div>
      </section>

      <LeaderboardView
        entries={leaderboardEntries}
        loading={leaderboardLoading}
        error={leaderboardError}
        compact
      />
    </div>
  );
};
