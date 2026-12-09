import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  AlertCircle,
  Clock,
  RotateCcw,
  User,
  Loader2,
} from 'lucide-react';
import {
  EXAM_QUESTIONS,
  EXAM_SECTIONS,
  ExamQuestion,
  MATCHING_DESCRIPTIONS,
} from '../data/examData';
import {
  ExamGradeReport,
  QuestionGradeResult,
  UserAnswers,
  countAnsweredQuestions,
  formatDuration,
  isQuestionAnswered,
} from '../utils/grading';
import { LeaderboardEntry } from '../services/leaderboardService';
import { ResultSummary } from './ResultSummary';
import { LeaderboardView } from './LeaderboardView';

interface ExamWorkspaceProps {
  playerName: string;
  answers: UserAnswers;
  onChangeAnswers: React.Dispatch<React.SetStateAction<UserAnswers>>;
  submittedReport: ExamGradeReport | null;
  isSubmitting: boolean;
  saveError: string | null;
  lastSavedEntryId: string | null;
  leaderboardEntries: LeaderboardEntry[];
  leaderboardLoading: boolean;
  leaderboardError: string | null;
  onSubmitExam: () => void;
  onResetExam: () => void;
  elapsedSeconds: number;
}

export const ExamWorkspace: React.FC<ExamWorkspaceProps> = ({
  playerName,
  answers,
  onChangeAnswers,
  submittedReport,
  isSubmitting,
  saveError,
  lastSavedEntryId,
  leaderboardEntries,
  leaderboardLoading,
  leaderboardError,
  onSubmitExam,
  onResetExam,
  elapsedSeconds,
}) => {
  const [onlyIncorrect, setOnlyIncorrect] = useState(false);

  const answeredCount = countAnsweredQuestions(answers);
  const totalQuestions = EXAM_QUESTIONS.length;
  const progressPercent = Math.round((answeredCount / totalQuestions) * 100);

  const scrollToQuestion = (qId: number) => {
    const el = document.getElementById(`question-${qId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const setMcqAnswer = (qId: number, optionKey: string) => {
    if (submittedReport || isSubmitting) return;
    onChangeAnswers((prev) => ({
      ...prev,
      mcq: { ...prev.mcq, [qId]: optionKey },
    }));
  };

  const setTrueFalseAnswer = (qId: number, value: string) => {
    if (submittedReport || isSubmitting) return;
    onChangeAnswers((prev) => ({
      ...prev,
      trueFalse: { ...prev.trueFalse, [qId]: value },
    }));
  };

  const setMatchingAnswer = (qId: number, letter: string) => {
    if (submittedReport || isSubmitting) return;
    onChangeAnswers((prev) => ({
      ...prev,
      matching: {
        ...prev.matching,
        [qId]: prev.matching[qId] === letter ? '' : letter,
      },
    }));
  };

  const renderStatusBadge = (result: QuestionGradeResult) => {
    if (result.status === 'correct') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#059669] dark:text-emerald-400">
          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          Зөв ({result.earnedPoints}/{result.maxPoints})
        </span>
      );
    }
    if (result.status === 'partial') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D97706] dark:text-amber-400">
          <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          Хэсэгчилсэн ({result.earnedPoints}/{result.maxPoints})
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DC2626] dark:text-rose-400">
        <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        {result.status === 'unanswered' ? 'Хариулаагүй' : 'Буруу'} ({result.earnedPoints}/
        {result.maxPoints})
      </span>
    );
  };

  const renderFeedbackPanel = (q: ExamQuestion, result: QuestionGradeResult) => {
    const borderClass =
      result.status === 'correct'
        ? 'border-[#A7F3D0] dark:border-emerald-800/70 bg-[#ECFDF5]/60 dark:bg-emerald-950/35'
        : result.status === 'partial'
        ? 'border-[#FDE68A] dark:border-amber-800/70 bg-[#FFFBEB]/70 dark:bg-amber-950/35'
        : 'border-[#FECACA] dark:border-rose-800/70 bg-[#FEF2F2]/70 dark:bg-rose-950/35';

    return (
      <div className={`mt-4 p-4 rounded-lg border ${borderClass} space-y-2`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          {renderStatusBadge(result)}
        </div>

        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">{result.feedbackNote}</p>

        <div className="pt-2 border-t border-slate-200/70 dark:border-slate-700/70 text-xs sm:text-sm space-y-1">
          <p className="text-slate-800 dark:text-slate-200">
            <span className="font-semibold text-slate-900 dark:text-slate-100">Зөв хариулт: </span>
            {q.answerKeyText}
          </p>
          <p className="text-slate-600 dark:text-slate-400">{q.explanation}</p>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {submittedReport && (
        <div className="space-y-8">
          <ResultSummary
            playerName={playerName}
            report={submittedReport}
            durationSeconds={elapsedSeconds}
            onlyIncorrect={onlyIncorrect}
            onToggleOnlyIncorrect={() => setOnlyIncorrect((v) => !v)}
            onResetAll={() => {
              setOnlyIncorrect(false);
              onResetExam();
            }}
            saveError={saveError}
          />

          <LeaderboardView
            entries={leaderboardEntries}
            loading={leaderboardLoading}
            error={leaderboardError}
            highlightEntryId={lastSavedEntryId}
            compact
          />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-10">
          {EXAM_SECTIONS.map((section) => {
            const sectionQuestions = EXAM_QUESTIONS.filter((q) => {
              if (q.section !== section.id) return false;
              if (submittedReport && onlyIncorrect) {
                const res = submittedReport.questionResults[q.id];
                return res.earnedPoints < res.maxPoints;
              }
              return true;
            });

            if (sectionQuestions.length === 0) return null;

            const isMatchingSection = section.id === 'III';

            return (
              <section key={section.id} id={`section-${section.id}`} className="space-y-4">
                <div className="pb-3 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <div>
                    <h2 className="font-editorial text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
                      {section.roman}. {section.title}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{section.subtitle}</p>
                  </div>
                  <span className="text-xs font-mono tabular-nums font-semibold text-slate-500 dark:text-slate-400 shrink-0">
                    {section.questionIds.length} асуулт
                  </span>
                </div>

                {isMatchingSection && (
                  <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2.5">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Баруун талын мэдээлэл (A–E)
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                      {MATCHING_DESCRIPTIONS.map((item) => {
                        const usedCount = Object.values(answers.matching).filter(
                          (v) => v === item.key
                        ).length;
                        return (
                          <div
                            key={item.key}
                            className={`flex items-start gap-2.5 p-2.5 rounded-lg border ${
                              usedCount > 0
                                ? 'bg-slate-50 dark:bg-slate-900/70 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                                : 'bg-white dark:bg-slate-900/30 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-slate-100'
                            }`}
                          >
                            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 shrink-0">
                              {item.key}
                            </span>
                            <span className="leading-snug">{item.text}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="space-y-4">
                  {sectionQuestions.map((q) => {
                    const result = submittedReport ? submittedReport.questionResults[q.id] : null;
                    return (
                      <article
                        key={q.id}
                        id={`question-${q.id}`}
                        className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-baseline gap-3">
                            <span className="font-mono text-sm font-semibold tabular-nums text-slate-400 dark:text-slate-500 shrink-0">
                              {String(q.id).padStart(2, '0')}.
                            </span>
                            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                              {q.prompt}
                            </h3>
                          </div>
                          <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                            {q.maxPoints} хэсэг оноо
                          </span>
                        </div>

                        {q.type === 'mcq' && q.options && (
                          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 pl-0 sm:pl-7">
                            {q.options.map((opt) => {
                              const isSelected = answers.mcq[q.id] === opt.key;
                              const isCorrectOpt = result && q.correctAnswer === opt.key;
                              const isWrongSelected =
                                result && isSelected && q.correctAnswer !== opt.key;

                              let cardStyle =
                                'border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900/50 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-800 dark:text-slate-200';
                              if (isSelected && !result) {
                                cardStyle =
                                  'border-[#1E40AF] dark:border-blue-500 bg-[#EFF6FF] dark:bg-blue-950/50 text-[#1E3A8A] dark:text-blue-200 font-semibold';
                              } else if (isCorrectOpt) {
                                cardStyle =
                                  'border-[#059669] dark:border-emerald-600 bg-[#ECFDF5] dark:bg-emerald-950/50 text-[#065F46] dark:text-emerald-200 font-semibold';
                              } else if (isWrongSelected) {
                                cardStyle =
                                  'border-[#DC2626] dark:border-rose-600 bg-[#FEF2F2] dark:bg-rose-950/50 text-[#991B1B] dark:text-rose-200 font-semibold';
                              }

                              return (
                                <button
                                  key={opt.key}
                                  type="button"
                                  disabled={Boolean(submittedReport)}
                                  onClick={() => setMcqAnswer(q.id, opt.key)}
                                  className={`flex items-center gap-3 px-4 py-3 rounded-lg border text-left text-sm transition-colors cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] dark:focus-visible:ring-blue-500 ${cardStyle}`}
                                >
                                  <span className="font-mono text-xs font-bold w-6 h-6 rounded flex items-center justify-center border border-current/25 shrink-0">
                                    {opt.key}
                                  </span>
                                  <span className="flex-1">{opt.label}</span>
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {q.type === 'true_false' && (
                          <div className="mt-4 flex flex-wrap gap-3 pl-0 sm:pl-7">
                            {(['Үнэн', 'Худал'] as const).map((choice) => {
                              const isSelected = answers.trueFalse[q.id] === choice;
                              const isCorrectChoice = result && q.correctAnswer === choice;
                              const isWrongSelected =
                                result && isSelected && q.correctAnswer !== choice;

                              let btnStyle =
                                'border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900/50 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800/70 text-slate-800 dark:text-slate-200';
                              if (isSelected && !result) {
                                btnStyle =
                                  'border-[#1E40AF] dark:border-blue-500 bg-[#EFF6FF] dark:bg-blue-950/50 text-[#1E3A8A] dark:text-blue-200 font-semibold';
                              } else if (isCorrectChoice) {
                                btnStyle =
                                  'border-[#059669] dark:border-emerald-600 bg-[#ECFDF5] dark:bg-emerald-950/50 text-[#065F46] dark:text-emerald-200 font-semibold';
                              } else if (isWrongSelected) {
                                btnStyle =
                                  'border-[#DC2626] dark:border-rose-600 bg-[#FEF2F2] dark:bg-rose-950/50 text-[#991B1B] dark:text-rose-200 font-semibold';
                              }

                              return (
                                <button
                                  key={choice}
                                  type="button"
                                  disabled={Boolean(submittedReport)}
                                  onClick={() => setTrueFalseAnswer(q.id, choice)}
                                  className={`min-w-[120px] px-5 py-2.5 rounded-lg border text-sm transition-colors cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] dark:focus-visible:ring-blue-500 ${btnStyle}`}
                                >
                                  {choice}
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {q.type === 'matching' && (
                          <div className="mt-4 pl-0 sm:pl-7 space-y-3">
                            <div className="flex flex-wrap items-center gap-2">
                              {(['A', 'B', 'C', 'D', 'E'] as const).map((letter) => {
                                const isSelected = answers.matching[q.id] === letter;
                                const isCorrectLetter = result && q.correctAnswer === letter;
                                const isWrongSelected =
                                  result && isSelected && q.correctAnswer !== letter;

                                let btnStyle =
                                  'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/50 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200';
                                if (isSelected && !result) {
                                  btnStyle =
                                    'border-[#1E40AF] dark:border-blue-500 bg-[#1E40AF] dark:bg-blue-600 text-white font-semibold';
                                } else if (isCorrectLetter) {
                                  btnStyle =
                                    'border-[#059669] dark:border-emerald-600 bg-[#059669] dark:bg-emerald-600 text-white font-semibold';
                                } else if (isWrongSelected) {
                                  btnStyle =
                                    'border-[#DC2626] dark:border-rose-600 bg-[#DC2626] dark:bg-rose-600 text-white font-semibold';
                                }

                                return (
                                  <button
                                    key={letter}
                                    type="button"
                                    disabled={Boolean(submittedReport)}
                                    onClick={() => setMatchingAnswer(q.id, letter)}
                                    className={`w-10 h-10 rounded-lg border font-mono text-sm font-bold transition-colors cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] dark:focus-visible:ring-blue-500 ${btnStyle}`}
                                    aria-label={`${q.prompt} — ${letter}`}
                                  >
                                    {letter}
                                  </button>
                                );
                              })}

                              {answers.matching[q.id] && (
                                <span className="text-sm text-slate-700 dark:text-slate-300 ml-2">
                                  →{' '}
                                  {
                                    MATCHING_DESCRIPTIONS.find(
                                      (d) => d.key === answers.matching[q.id]
                                    )?.text
                                  }
                                </span>
                              )}
                            </div>
                          </div>
                        )}

                        {q.type === 'short_text' && (
                          <div className="mt-4 pl-0 sm:pl-7">
                            <textarea
                              rows={3}
                              disabled={Boolean(submittedReport)}
                              value={answers.short21}
                              onChange={(e) =>
                                onChangeAnswers((prev) => ({
                                  ...prev,
                                  short21: e.target.value,
                                }))
                              }
                              placeholder="Өртөөний албаны ач холбогдлыг товч бичнэ үү..."
                              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#1E40AF] dark:focus:ring-blue-500 focus:border-[#1E40AF] dark:focus:border-blue-500 disabled:bg-slate-50 dark:disabled:bg-slate-900/40"
                            />
                          </div>
                        )}

                        {q.type === 'short_list_2' && (
                          <div className="mt-4 pl-0 sm:pl-7 space-y-2.5">
                            {[0, 1].map((idx) => (
                              <div key={idx} className="flex items-center gap-2.5">
                                <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400 w-5 shrink-0">
                                  {idx + 1}.
                                </span>
                                <input
                                  type="text"
                                  disabled={Boolean(submittedReport)}
                                  value={answers.short22[idx]}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    onChangeAnswers((prev) => {
                                      const next: [string, string] = [...prev.short22] as [
                                        string,
                                        string
                                      ];
                                      next[idx] = val;
                                      return { ...prev, short22: next };
                                    });
                                  }}
                                  placeholder={`Мөнх хааны ${idx + 1}-р ажил...`}
                                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#1E40AF] dark:focus:ring-blue-500 focus:border-[#1E40AF] dark:focus:border-blue-500 disabled:bg-slate-50 dark:disabled:bg-slate-900/40"
                                />
                              </div>
                            ))}
                          </div>
                        )}

                        {q.type === 'short_years' && (
                          <div className="mt-4 pl-0 sm:pl-7">
                            <input
                              type="text"
                              disabled={Boolean(submittedReport)}
                              value={answers.short23}
                              onChange={(e) =>
                                onChangeAnswers((prev) => ({
                                  ...prev,
                                  short23: e.target.value,
                                }))
                              }
                              placeholder="Жишээ нь: 1274, 1281 он"
                              className="w-full sm:max-w-sm rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#1E40AF] dark:focus:ring-blue-500 focus:border-[#1E40AF] dark:focus:border-blue-500 disabled:bg-slate-50 dark:disabled:bg-slate-900/40"
                            />
                          </div>
                        )}

                        {q.type === 'khanates_4' && (
                          <div className="mt-4 pl-0 sm:pl-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {[0, 1, 2, 3].map((idx) => (
                              <div key={idx} className="flex items-center gap-2.5">
                                <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400 w-5 shrink-0">
                                  {idx + 1}.
                                </span>
                                <input
                                  type="text"
                                  disabled={Boolean(submittedReport)}
                                  value={answers.khanates24[idx]}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    onChangeAnswers((prev) => {
                                      const next: [string, string, string, string] = [
                                        ...prev.khanates24,
                                      ] as [string, string, string, string];
                                      next[idx] = val;
                                      return { ...prev, khanates24: next };
                                    });
                                  }}
                                  placeholder={`${idx + 1}-р улсын нэр...`}
                                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#1E40AF] dark:focus:ring-blue-500 focus:border-[#1E40AF] dark:focus:border-blue-500 disabled:bg-slate-50 dark:disabled:bg-slate-900/40"
                                />
                              </div>
                            ))}
                          </div>
                        )}

                        {result && renderFeedbackPanel(q, result)}
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        {/* Sticky Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
          <div className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-5">
            <div className="pb-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs text-slate-500 dark:text-slate-400">Оролцогч</p>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate inline-flex items-center gap-1.5 mt-0.5">
                  <User className="w-3.5 h-3.5 text-[#1E40AF] dark:text-blue-400 shrink-0" aria-hidden="true" />
                  <span className="truncate">{playerName}</span>
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-1.5 rounded-md shrink-0">
                <Clock className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                {formatDuration(elapsedSeconds)}
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                <span>Хариулсан</span>
                <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                  {answeredCount} / {totalQuestions} ({progressPercent}%)
                </span>
              </div>
              <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#1E40AF] dark:bg-blue-500 transition-all duration-200"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Асуултууд</p>
              <div className="grid grid-cols-6 gap-1.5">
                {EXAM_QUESTIONS.map((q) => {
                  const answered = isQuestionAnswered(q.id, answers);
                  const graded = submittedReport?.questionResults[q.id];

                  let cellClass =
                    'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/60 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800';
                  if (graded) {
                    if (graded.status === 'correct') {
                      cellClass =
                        'border-[#059669] dark:border-emerald-600 bg-[#ECFDF5] dark:bg-emerald-950/60 text-[#065F46] dark:text-emerald-300 font-semibold';
                    } else if (graded.status === 'partial') {
                      cellClass =
                        'border-[#D97706] dark:border-amber-600 bg-[#FFFBEB] dark:bg-amber-950/60 text-[#92400E] dark:text-amber-300 font-semibold';
                    } else {
                      cellClass =
                        'border-[#DC2626] dark:border-rose-600 bg-[#FEF2F2] dark:bg-rose-950/60 text-[#991B1B] dark:text-rose-300 font-semibold';
                    }
                  } else if (answered) {
                    cellClass =
                      'border-[#1E40AF] dark:border-blue-500 bg-[#EFF6FF] dark:bg-blue-950/60 text-[#1E40AF] dark:text-blue-300 font-semibold';
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => scrollToQuestion(q.id)}
                      className={`h-9 rounded-md border font-mono text-xs tabular-nums transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] dark:focus-visible:ring-blue-500 ${cellClass}`}
                    >
                      {q.id}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
              {!submittedReport ? (
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={onSubmitExam}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#1E40AF] dark:bg-blue-600 hover:bg-[#1E3A8A] dark:hover:bg-blue-500 disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] dark:focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#111827]"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Оноо хадгалж байна...</span>
                    </>
                  ) : (
                    <span>Шалгалт дуусгах · 100 оноо</span>
                  )}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setOnlyIncorrect(false);
                    onResetExam();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-white text-white dark:text-slate-900 text-sm font-semibold transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  Шинэ шалгалт өгөх
                </button>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
