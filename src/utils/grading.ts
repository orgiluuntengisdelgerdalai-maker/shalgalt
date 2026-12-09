import { EXAM_QUESTIONS, EXAM_SECTIONS, ExamQuestion, SectionId } from '../data/examData';

export interface UserAnswers {
  mcq: Record<number, string>;
  trueFalse: Record<number, string>;
  matching: Record<number, string>;
}

export const INITIAL_USER_ANSWERS: UserAnswers = {
  mcq: {},
  trueFalse: {},
  matching: {},
};

export type QuestionStatus = 'correct' | 'partial' | 'incorrect' | 'unanswered';

export interface QuestionGradeResult {
  questionId: number;
  earnedPoints: number;
  autoPoints: number;
  maxPoints: number;
  status: QuestionStatus;
  userDisplay: string;
  feedbackNote: string;
}

export interface SectionSummary {
  sectionId: SectionId;
  roman: string;
  title: string;
  earnedPoints: number;
  maxPoints: number;
}

export interface ExamGradeReport {
  totalEarned: number;
  totalMax: number;
  percentage: number;
  letterGrade: 'A' | 'B' | 'C' | 'D' | 'F';
  gradeLabel: string;
  questionResults: Record<number, QuestionGradeResult>;
  sectionSummaries: SectionSummary[];
}

export function isQuestionAnswered(questionId: number, answers: UserAnswers): boolean {
  if (questionId >= 1 && questionId <= 10) {
    return Boolean(answers.mcq[questionId]);
  }
  if (questionId >= 11 && questionId <= 15) {
    return Boolean(answers.trueFalse[questionId]);
  }
  if (questionId >= 16 && questionId <= 20) {
    return Boolean(answers.matching[questionId]);
  }
  return false;
}

export function countAnsweredQuestions(answers: UserAnswers): number {
  return EXAM_QUESTIONS.filter((q) => isQuestionAnswered(q.id, answers)).length;
}

export function gradeSingleQuestion(
  question: ExamQuestion,
  answers: UserAnswers
): QuestionGradeResult {
  const id = question.id;
  let autoPoints = 0;
  let userDisplay = '';
  let feedbackNote = '';

  if (question.type === 'mcq') {
    const val = answers.mcq[id] || '';
    const opt = question.options?.find((o) => o.key === val);
    userDisplay = val ? `${val} — ${opt?.label ?? ''}` : 'Хариулаагүй';
    if (val === question.correctAnswer) {
      autoPoints = question.maxPoints;
      feedbackNote = 'Зөв хариулт.';
    } else if (!val) {
      feedbackNote = 'Хариулт сонгоогүй байна.';
    } else {
      feedbackNote = `Буруу сонголт. Зөв хариулт: ${question.answerKeyText}.`;
    }
  } else if (question.type === 'true_false') {
    const val = answers.trueFalse[id] || '';
    userDisplay = val || 'Хариулаагүй';
    if (val === question.correctAnswer) {
      autoPoints = question.maxPoints;
      feedbackNote = 'Зөв хариулт.';
    } else if (!val) {
      feedbackNote = 'Сонголт хийгээгүй байна.';
    } else {
      feedbackNote = `Зөв хариулт нь «${question.correctAnswer}».`;
    }
  } else if (question.type === 'matching') {
    const val = answers.matching[id] || '';
    const choice = question.matchingChoices?.find((c) => c.key === val);
    userDisplay = val ? `${val} — ${choice?.text ?? ''}` : 'Хариулаагүй';
    if (val === question.correctAnswer) {
      autoPoints = question.maxPoints;
      feedbackNote = 'Зөв тааруулсан байна.';
    } else if (!val) {
      feedbackNote = 'Тохирох үсгийг сонгоогүй байна.';
    } else {
      feedbackNote = `Зөв таарал: ${question.answerKeyText}.`;
    }
  }

  let status: QuestionStatus = 'incorrect';
  if (!isQuestionAnswered(id, answers)) {
    status = 'unanswered';
  } else if (autoPoints === question.maxPoints) {
    status = 'correct';
  } else if (autoPoints > 0) {
    status = 'partial';
  } else {
    status = 'incorrect';
  }

  return {
    questionId: id,
    earnedPoints: autoPoints,
    autoPoints,
    maxPoints: question.maxPoints,
    status,
    userDisplay,
    feedbackNote,
  };
}

export function gradeExam(answers: UserAnswers): ExamGradeReport {
  const questionResults: Record<number, QuestionGradeResult> = {};
  for (const q of EXAM_QUESTIONS) {
    questionResults[q.id] = gradeSingleQuestion(q, answers);
  }

  const sectionSummaries: SectionSummary[] = EXAM_SECTIONS.map((sec) => {
    const earnedPoints = sec.questionIds.reduce((sum, qId) => sum + questionResults[qId].earnedPoints, 0);
    return {
      sectionId: sec.id,
      roman: sec.roman,
      title: sec.title,
      earnedPoints,
      maxPoints: sec.totalPoints,
    };
  });

  const totalEarned = sectionSummaries.reduce((sum, s) => sum + s.earnedPoints, 0);
  const totalMax = sectionSummaries.reduce((sum, s) => sum + s.maxPoints, 0);
  const percentage = totalMax > 0 ? Math.round((totalEarned / totalMax) * 100) : 0;

  let letterGrade: 'A' | 'B' | 'C' | 'D' | 'F' = 'F';
  let gradeLabel = 'Дахин давтах шаардлагатай';
  if (percentage >= 90) {
    letterGrade = 'A';
    gradeLabel = 'Онц сайн';
  } else if (percentage >= 80) {
    letterGrade = 'B';
    gradeLabel = 'Сайн';
  } else if (percentage >= 70) {
    letterGrade = 'C';
    gradeLabel = 'Дунд';
  } else if (percentage >= 60) {
    letterGrade = 'D';
    gradeLabel = 'Хангалттай';
  }

  return {
    totalEarned,
    totalMax,
    percentage,
    letterGrade,
    gradeLabel,
    questionResults,
    sectionSummaries,
  };
}

export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
