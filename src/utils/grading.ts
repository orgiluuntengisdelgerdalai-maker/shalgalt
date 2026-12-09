import { EXAM_QUESTIONS, EXAM_SECTIONS, ExamQuestion, SectionId } from '../data/examData';

export interface UserAnswers {
  mcq: Record<number, string>; // questionId -> 'A'|'B'|'C'|'D'
  trueFalse: Record<number, string>; // questionId -> 'Үнэн'|'Худал'
  matching: Record<number, string>; // questionId -> 'A'|'B'|'C'|'D'|'E'
  short21: string;
  short22: [string, string];
  short23: string;
  khanates24: [string, string, string, string];
}

export const INITIAL_USER_ANSWERS: UserAnswers = {
  mcq: {},
  trueFalse: {},
  matching: {},
  short21: '',
  short22: ['', ''],
  short23: '',
  khanates24: ['', '', '', ''],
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
  isOpenEnded: boolean;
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

export interface AttemptHistoryEntry {
  id: string;
  timestamp: string;
  mode: 'exam' | 'practice';
  durationSeconds: number;
  totalEarned: number;
  totalMax: number;
  percentage: number;
  letterGrade: string;
  sectionScores: Record<SectionId, { earned: number; max: number }>;
}

function normalizeMn(text: string): string {
  return text
    .toLowerCase()
    .replace(/[.,;:!?«»"'()[\]\-–—/]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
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
  if (questionId === 21) {
    return answers.short21.trim().length > 0;
  }
  if (questionId === 22) {
    return answers.short22.some((v) => v.trim().length > 0);
  }
  if (questionId === 23) {
    return answers.short23.trim().length > 0;
  }
  if (questionId === 24) {
    return answers.khanates24.some((v) => v.trim().length > 0);
  }
  return false;
}

export function countAnsweredQuestions(answers: UserAnswers): number {
  return EXAM_QUESTIONS.filter((q) => isQuestionAnswered(q.id, answers)).length;
}

function gradeQ21(raw: string): { points: number; note: string } {
  const norm = normalizeMn(raw);
  if (!norm) {
    return { points: 0, note: 'Хариулт бичээгүй байна.' };
  }

  const infoGroup = ['мэдээ', 'мэдээл', 'зар', 'зарлиг', 'элч', 'шуудан', 'бичиг'];
  const linkGroup = ['холбо', 'зорч', 'түргэс', 'хурдан', 'шуурхай', 'дамжуул', 'хүргэ'];
  const domainGroup = ['цэрэг', 'худалдаа', 'аян', 'захиргаа', 'алба'];

  const hasInfo = infoGroup.some((stem) => norm.includes(stem));
  const hasLink = linkGroup.some((stem) => norm.includes(stem));
  const hasDomain = domainGroup.some((stem) => norm.includes(stem));

  const matchedGroups = [hasInfo, hasLink, hasDomain].filter(Boolean).length;

  if (matchedGroups >= 2) {
    return {
      points: 2,
      note: 'Мэдээлэл, холбоо болон түргэн шуурхай хүргэх үүргийг зөв тодорхойлсон байна.',
    };
  }
  if (matchedGroups === 1 || norm.length >= 10) {
    return {
      points: 1,
      note: 'Гол санааг хэсэгчлэн дурдсан байна. Хариултын түлхүүртэй тулган шалгана уу.',
    };
  }
  return {
    points: 0,
    note: 'Хариултын түлхүүрт заасан гол утгатай таарсангүй. Өөрөө тулган үнэлж болно.',
  };
}

function detectQ22Category(raw: string): string | null {
  const norm = normalizeMn(raw);
  if (!norm) return null;

  if (norm.includes('тооллого') || norm.includes('хүн ам')) return 'census';
  if (norm.includes('татвар') || norm.includes('алба')) return 'tax';
  if (norm.includes('худалдаа') || norm.includes('журам') || norm.includes('зоос') || norm.includes('мөнгө')) return 'trade';
  if (norm.includes('захиргаа') || norm.includes('шинэчл') || norm.includes('төр') || norm.includes('засаг')) return 'admin';
  if (norm.includes('өртөө')) return 'relay';
  return null;
}

function gradeQ22(items: [string, string]): { points: number; note: string } {
  const filled = items.map((s) => s.trim()).filter(Boolean);
  if (filled.length === 0) {
    return { points: 0, note: 'Хариулт бичээгүй байна.' };
  }

  const matchedCats = new Set<string>();
  filled.forEach((entry) => {
    const cat = detectQ22Category(entry);
    if (cat) matchedCats.add(cat);
  });

  const points = Math.min(2, matchedCats.size);
  if (points === 2) {
    return {
      points: 2,
      note: 'Мөнх хааны хийсэн хоёр үндсэн шинэчлэл, ажлыг зөв бичсэн байна.',
    };
  }
  if (points === 1) {
    return {
      points: 1,
      note: 'Нэг зөв ажил дурдсан байна. Хоёр дахь хариултыг түлхүүртэй тулгана уу.',
    };
  }
  return {
    points: 0,
    note: 'Түлхүүрийн үндсэн санаатай таарсангүй. Өөрөө тулган үнэлэх боломжтой.',
  };
}

function gradeQ23(raw: string): { points: number; note: string } {
  const norm = normalizeMn(raw);
  if (!norm) {
    return { points: 0, note: 'Хариулт бичээгүй байна.' };
  }

  const has1274 = /\b1274\b/.test(norm);
  const has1281 = /\b1281\b/.test(norm);

  if (has1274 && has1281) {
    return { points: 2, note: '1274 ба 1281 оныг хоёуланг нь зөв бичсэн байна.' };
  }
  if (has1274 || has1281) {
    const found = has1274 ? '1274' : '1281';
    const missing = has1274 ? '1281' : '1274';
    return {
      points: 1,
      note: `${found} он зөв байна, харин ${missing} он дутуу байна.`,
    };
  }
  return { points: 0, note: 'Зөв онууд нь 1274 ба 1281 он юм.' };
}

type KhanateId = 'yuan' | 'chagatai' | 'golden_horde' | 'ilkhanate';

function detectKhanate(raw: string): KhanateId | null {
  const norm = normalizeMn(raw);
  if (!norm) return null;

  if (norm.includes('юань') || norm.includes('хубилай')) return 'yuan';
  if (norm.includes('цагаадай') || norm.includes('цагадай')) return 'chagatai';
  if (norm.includes('алтан орд') || norm.includes('зүчи') || norm.includes('зүч')) return 'golden_horde';
  if (norm.includes('ил хаан') || norm.includes('илхаан') || norm.includes('хүлэгү') || norm.includes('хулагу')) return 'ilkhanate';

  return null;
}

function gradeQ24(items: [string, string, string, string]): { points: number; note: string } {
  const filled = items.map((s) => s.trim()).filter(Boolean);
  if (filled.length === 0) {
    return { points: 0, note: 'Хариулт бичээгүй байна.' };
  }

  const matched = new Set<KhanateId>();
  filled.forEach((entry) => {
    const k = detectKhanate(entry);
    if (k) matched.add(k);
  });

  const points = Math.min(4, matched.size);
  if (points === 4) {
    return { points: 4, note: 'Дөрвөн их улсыг бүгдийг нь зөв нэрлэсэн байна.' };
  }
  if (points > 0) {
    return {
      points,
      note: `${points}/4 улс зөв таарсан байна. Үлдсэн улсуудыг түлхүүртэй тулгана уу.`,
    };
  }
  return { points: 0, note: 'Дөрвөн улсын нэртэй таарсангүй.' };
}

export function gradeSingleQuestion(
  question: ExamQuestion,
  answers: UserAnswers,
  manualOverrides: Record<number, number> = {}
): QuestionGradeResult {
  const id = question.id;
  let autoPoints = 0;
  let userDisplay = '';
  let feedbackNote = '';
  let isOpenEnded = false;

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
  } else if (question.type === 'short_text') {
    isOpenEnded = true;
    userDisplay = answers.short21.trim() || 'Хариулаагүй';
    const res = gradeQ21(answers.short21);
    autoPoints = res.points;
    feedbackNote = res.note;
  } else if (question.type === 'short_list_2') {
    isOpenEnded = true;
    const filled = answers.short22.map((s, idx) => (s.trim() ? `${idx + 1}. ${s.trim()}` : '')).filter(Boolean);
    userDisplay = filled.length > 0 ? filled.join(' · ') : 'Хариулаагүй';
    const res = gradeQ22(answers.short22);
    autoPoints = res.points;
    feedbackNote = res.note;
  } else if (question.type === 'short_years') {
    userDisplay = answers.short23.trim() || 'Хариулаагүй';
    const res = gradeQ23(answers.short23);
    autoPoints = res.points;
    feedbackNote = res.note;
  } else if (question.type === 'khanates_4') {
    isOpenEnded = true;
    const filled = answers.khanates24.map((s, idx) => (s.trim() ? `${idx + 1}. ${s.trim()}` : '')).filter(Boolean);
    userDisplay = filled.length > 0 ? filled.join(' · ') : 'Хариулаагүй';
    const res = gradeQ24(answers.khanates24);
    autoPoints = res.points;
    feedbackNote = res.note;
  }

  const hasOverride = typeof manualOverrides[id] === 'number';
  const earnedPoints = hasOverride
    ? Math.max(0, Math.min(question.maxPoints, manualOverrides[id]))
    : autoPoints;

  let status: QuestionStatus = 'incorrect';
  if (!isQuestionAnswered(id, answers) && !hasOverride) {
    status = 'unanswered';
  } else if (earnedPoints === question.maxPoints) {
    status = 'correct';
  } else if (earnedPoints > 0) {
    status = 'partial';
  } else {
    status = 'incorrect';
  }

  return {
    questionId: id,
    earnedPoints,
    autoPoints,
    maxPoints: question.maxPoints,
    status,
    userDisplay,
    feedbackNote,
    isOpenEnded,
  };
}

export function gradeExam(
  answers: UserAnswers,
  manualOverrides: Record<number, number> = {}
): ExamGradeReport {
  const questionResults: Record<number, QuestionGradeResult> = {};
  for (const q of EXAM_QUESTIONS) {
    questionResults[q.id] = gradeSingleQuestion(q, answers, manualOverrides);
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
