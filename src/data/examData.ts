export type SectionId = 'I' | 'II' | 'III' | 'IV' | 'V';

export type QuestionType =
  | 'mcq'
  | 'true_false'
  | 'matching'
  | 'short_text'
  | 'short_list_2'
  | 'short_years'
  | 'khanates_4';

export interface McqOption {
  key: 'A' | 'B' | 'C' | 'D';
  label: string;
}

export interface MatchingChoice {
  key: 'A' | 'B' | 'C' | 'D' | 'E';
  text: string;
}

export interface ExamQuestion {
  id: number;
  section: SectionId;
  type: QuestionType;
  prompt: string;
  maxPoints: number;
  options?: McqOption[];
  correctAnswer: string;
  answerKeyText: string;
  explanation: string;
  matchingChoices?: MatchingChoice[];
}

export interface SectionInfo {
  id: SectionId;
  roman: string;
  title: string;
  subtitle: string;
  totalPoints: number;
  questionIds: number[];
}

export const MATCHING_DESCRIPTIONS: MatchingChoice[] = [
  { key: 'A', text: 'Их Юань улсыг байгуулсан' },
  { key: 'B', text: 'Их Монгол Улсыг үндэслэн байгуулсан' },
  { key: 'C', text: 'Хүн амын тооллого, алба татварын ажлыг зохион байгуулсан' },
  { key: 'D', text: 'Хархорумыг нийслэл болгосон' },
  { key: 'E', text: '1246–1248 онд хаан ширээнд суусан' },
];

export const EXAM_SECTIONS: SectionInfo[] = [
  {
    id: 'I',
    roman: 'I',
    title: 'Сонгох асуулт',
    subtitle: 'Зөв хариултыг A, B, C, D сонголтоос тэмдэглэнэ үү. Нэг асуулт 1 оноо.',
    totalPoints: 10,
    questionIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  },
  {
    id: 'II',
    roman: 'II',
    title: 'Үнэн эсвэл худал',
    subtitle: 'Өгүүлбэр бүрийн ард Үнэн эсвэл Худал гэж сонгоно уу. Нийт 5 оноо.',
    totalPoints: 5,
    questionIds: [11, 12, 13, 14, 15],
  },
  {
    id: 'III',
    roman: 'III',
    title: 'Тааруулах',
    subtitle: 'Зүүн талын хааныг баруун талын мэдээлэлтэй тааруулж, тохирох үсгийг сонгоно уу. Нийт 5 оноо.',
    totalPoints: 5,
    questionIds: [16, 17, 18, 19, 20],
  },
  {
    id: 'IV',
    roman: 'IV',
    title: 'Богино хариулт',
    subtitle: 'Асуулт бүрд товч бөгөөд тодорхой хариулт бичнэ үү. Асуулт бүр 2 оноо, нийт 6 оноо.',
    totalPoints: 6,
    questionIds: [21, 22, 23],
  },
  {
    id: 'V',
    roman: 'V',
    title: 'Дэлгэрэнгүй хариулт',
    subtitle: 'Мөнх хааны дараах дөрвөн их улсыг нэрлэж бичнэ үү. Нийт 4 оноо.',
    totalPoints: 4,
    questionIds: [24],
  },
];

export const EXAM_QUESTIONS: ExamQuestion[] = [
  // Section I: Multiple Choice (1-10)
  {
    id: 1,
    section: 'I',
    type: 'mcq',
    prompt: 'Их Монгол Улсыг хэдэн онд байгуулсан бэ?',
    maxPoints: 1,
    options: [
      { key: 'A', label: '1186' },
      { key: 'B', label: '1206' },
      { key: 'C', label: '1229' },
      { key: 'D', label: '1271' },
    ],
    correctAnswer: 'B',
    answerKeyText: 'B — 1206',
    explanation: '1206 онд Онон мөрний эхэнд болсон Их Хуралдайгаар Тэмүжинг Чингис хаанд өргөмжилж, Их Монгол Улсыг байгуулсан.',
  },
  {
    id: 2,
    section: 'I',
    type: 'mcq',
    prompt: 'Чингис хааны дараа Их Монгол Улсын хаан болсон хүн хэн бэ?',
    maxPoints: 1,
    options: [
      { key: 'A', label: 'Гүюг хаан' },
      { key: 'B', label: 'Мөнх хаан' },
      { key: 'C', label: 'Өгэдэй хаан' },
      { key: 'D', label: 'Хубилай хаан' },
    ],
    correctAnswer: 'C',
    answerKeyText: 'C — Өгэдэй хаан',
    explanation: '1229 онд Хэрлэнгийн Хөдөө аралд болсон Их Хуралдайгаар Чингис хааны гэрээс ёсоор Өгэдэй хаан ширээнд суусан.',
  },
  {
    id: 3,
    section: 'I',
    type: 'mcq',
    prompt: 'Өгэдэй хаан нийслэлээ хаана байгуулсан бэ?',
    maxPoints: 1,
    options: [
      { key: 'A', label: 'Дайду' },
      { key: 'B', label: 'Хархорум' },
      { key: 'C', label: 'Шанду' },
      { key: 'D', label: 'Кёүшю' },
    ],
    correctAnswer: 'B',
    answerKeyText: 'B — Хархорум',
    explanation: 'Өгэдэй хаан Орхоны хөндийд Хархорум хотыг өргөтгөн барьж, Их Монгол Улсын нийслэл болгосон.',
  },
  {
    id: 4,
    section: 'I',
    type: 'mcq',
    prompt: 'Их хаан болохдоо Гүюг хэдэн онд өргөмжлөгдсөн бэ?',
    maxPoints: 1,
    options: [
      { key: 'A', label: '1229' },
      { key: 'B', label: '1241' },
      { key: 'C', label: '1246' },
      { key: 'D', label: '1251' },
    ],
    correctAnswer: 'C',
    answerKeyText: 'C — 1246',
    explanation: 'Гүюг хаан 1246 онд Их Хуралдайгаар Их хаанд өргөмжлөгдөж, 1248 он хүртэл төр барьсан.',
  },
  {
    id: 5,
    section: 'I',
    type: 'mcq',
    prompt: 'Мөнх хаан хэдэн онд хаан ширээнд суусан бэ?',
    maxPoints: 1,
    options: [
      { key: 'A', label: '1246' },
      { key: 'B', label: '1251' },
      { key: 'C', label: '1260' },
      { key: 'D', label: '1271' },
    ],
    correctAnswer: 'B',
    answerKeyText: 'B — 1251',
    explanation: 'Тулуйн хөвгүүн Мөнх 1251 онд Их Монгол Улсын дөрөв дэх Их хаанаар өргөмжлөгдсөн.',
  },
  {
    id: 6,
    section: 'I',
    type: 'mcq',
    prompt: 'Хубилай хаан Их Юань улсыг хэдэн онд байгуулсан бэ?',
    maxPoints: 1,
    options: [
      { key: 'A', label: '1251' },
      { key: 'B', label: '1260' },
      { key: 'C', label: '1271' },
      { key: 'D', label: '1279' },
    ],
    correctAnswer: 'C',
    answerKeyText: 'C — 1271',
    explanation: 'Хубилай хаан 1271 онд улсын нэрийг Их Юань хэмээн тунхагласан.',
  },
  {
    id: 7,
    section: 'I',
    type: 'mcq',
    prompt: 'Юань улсын нийслэл аль хот байсан бэ?',
    maxPoints: 1,
    options: [
      { key: 'A', label: 'Хархорум' },
      { key: 'B', label: 'Дайду буюу Хаанбалиг' },
      { key: 'C', label: 'Самарканд' },
      { key: 'D', label: 'Кёүшю' },
    ],
    correctAnswer: 'B',
    answerKeyText: 'B — Дайду буюу Хаанбалиг',
    explanation: 'Хубилай хаан нийслэлийг Дайду буюу Хаанбалиг (өнөөгийн Бээжин) хотод шилжүүлэн байгуулсан.',
  },
  {
    id: 8,
    section: 'I',
    type: 'mcq',
    prompt: 'Монголчууд Япон руу хэдэн онд довтолсон бэ?',
    maxPoints: 1,
    options: [
      { key: 'A', label: '1235, 1241' },
      { key: 'B', label: '1274, 1281' },
      { key: 'C', label: '1271, 1279' },
      { key: 'D', label: '1368, 1370' },
    ],
    correctAnswer: 'B',
    answerKeyText: 'B — 1274, 1281',
    explanation: 'Их Юань улсын цэрэг Японы арлууд руу 1274 болон 1281 онуудад хоёр удаа усан болон хуурай замын аян дайн хийсэн.',
  },
  {
    id: 9,
    section: 'I',
    type: 'mcq',
    prompt: 'Япон дахь хүчтэй шуургыг юу гэж нэрлэсэн бэ?',
    maxPoints: 1,
    options: [
      { key: 'A', label: 'Камиказэ' },
      { key: 'B', label: 'Хархорум' },
      { key: 'C', label: 'Өртөө' },
      { key: 'D', label: 'Шанду' },
    ],
    correctAnswer: 'A',
    answerKeyText: 'A — Камиказэ',
    explanation: 'Монголын усан флотод хохирол учруулсан хүчтэй далайн хар салхийг япончууд «Тэнгэрийн салхи» буюу Камиказэ хэмээн нэрлэсэн.',
  },
  {
    id: 10,
    section: 'I',
    type: 'mcq',
    prompt: 'Алтан Ордны Улсыг өөрөөр ямар улс гэж нэрлэдэг байсан бэ?',
    maxPoints: 1,
    options: [
      { key: 'A', label: 'Зүчийн улс' },
      { key: 'B', label: 'Юань улс' },
      { key: 'C', label: 'Ил хаант улс' },
      { key: 'D', label: 'Цагаадайн улс' },
    ],
    correctAnswer: 'A',
    answerKeyText: 'A — Зүчийн улс',
    explanation: 'Алтан Ордны Улсыг Чингис хааны ууган хүү Зүчийн нэрээр Зүчийн улс гэж нэрлэдэг байсан.',
  },

  // Section II: True or False (11-15)
  {
    id: 11,
    section: 'II',
    type: 'true_false',
    prompt: 'Чингис хаан Их Монгол Улсыг байгуулсан.',
    maxPoints: 1,
    correctAnswer: 'Үнэн',
    answerKeyText: 'Үнэн',
    explanation: 'Чингис хаан 1206 онд Монголын олон аймаг, улсуудыг нэгтгэн Их Монгол Улсыг байгуулсан.',
  },
  {
    id: 12,
    section: 'II',
    type: 'true_false',
    prompt: 'Өгэдэй хаан 1229 онд Их хаанаар өргөмжлөгдсөн.',
    maxPoints: 1,
    correctAnswer: 'Үнэн',
    answerKeyText: 'Үнэн',
    explanation: 'Өгэдэй хаан 1229 оны Их Хуралдайгаар Их хаан болсон.',
  },
  {
    id: 13,
    section: 'II',
    type: 'true_false',
    prompt: 'Гүюг хаан 1246–1248 онд хаан ширээнд суусан.',
    maxPoints: 1,
    correctAnswer: 'Үнэн',
    answerKeyText: 'Үнэн',
    explanation: 'Гүюг хаан 1246 онд хаан сууж, 1248 онд нас барах хүртлээ төр барьсан.',
  },
  {
    id: 14,
    section: 'II',
    type: 'true_false',
    prompt: 'Японыг довтолсон Монголын арми хоёр удаа амжилттай эзэлсэн.',
    maxPoints: 1,
    correctAnswer: 'Худал',
    answerKeyText: 'Худал',
    explanation: '1274 ба 1281 оны хоёр аян дайн хоёулаа эсэргүүцэл болон далайн шуурганаас болж амжилтгүй болсон.',
  },
  {
    id: 15,
    section: 'II',
    type: 'true_false',
    prompt: 'Юань улс 1368 онд мөхсөн.',
    maxPoints: 1,
    correctAnswer: 'Үнэн',
    answerKeyText: 'Үнэн',
    explanation: '1368 онд Тогоонтөмөр хаан Дайду хотоос ухарч, Монгол орондоо буцаж ирснээр Хятад дахь Юань улсын засаглал дууссан.',
  },

  // Section III: Matching (16-20)
  {
    id: 16,
    section: 'III',
    type: 'matching',
    prompt: 'Чингис хаан',
    maxPoints: 1,
    correctAnswer: 'B',
    answerKeyText: 'B — Их Монгол Улсыг үндэслэн байгуулсан',
    explanation: 'Чингис хаан 1206 онд Их Монгол Улсыг үндэслэн байгуулсан.',
    matchingChoices: MATCHING_DESCRIPTIONS,
  },
  {
    id: 17,
    section: 'III',
    type: 'matching',
    prompt: 'Өгэдэй хаан',
    maxPoints: 1,
    correctAnswer: 'D',
    answerKeyText: 'D — Хархорумыг нийслэл болгосон',
    explanation: 'Өгэдэй хаан Хархорум хотыг Их Монгол Улсын нийслэл болгон байгуулсан.',
    matchingChoices: MATCHING_DESCRIPTIONS,
  },
  {
    id: 18,
    section: 'III',
    type: 'matching',
    prompt: 'Гүюг хаан',
    maxPoints: 1,
    correctAnswer: 'E',
    answerKeyText: 'E — 1246–1248 онд хаан ширээнд суусан',
    explanation: 'Гүюг хаан 1246–1248 оны хооронд төр барьсан.',
    matchingChoices: MATCHING_DESCRIPTIONS,
  },
  {
    id: 19,
    section: 'III',
    type: 'matching',
    prompt: 'Мөнх хаан',
    maxPoints: 1,
    correctAnswer: 'C',
    answerKeyText: 'C — Хүн амын тооллого, алба татварын ажлыг зохион байгуулсан',
    explanation: 'Мөнх хаан улс даяар хүн амын тооллого явуулж, алба татварыг журамласан.',
    matchingChoices: MATCHING_DESCRIPTIONS,
  },
  {
    id: 20,
    section: 'III',
    type: 'matching',
    prompt: 'Хубилай хаан',
    maxPoints: 1,
    correctAnswer: 'A',
    answerKeyText: 'A — Их Юань улсыг байгуулсан',
    explanation: 'Хубилай хаан 1271 онд Их Юань улсыг байгуулсан.',
    matchingChoices: MATCHING_DESCRIPTIONS,
  },

  // Section IV: Short Answer (21-23)
  {
    id: 21,
    section: 'IV',
    type: 'short_text',
    prompt: 'Өртөөний алба ямар хэрэгтэй байсан бэ?',
    maxPoints: 2,
    correctAnswer: 'Өртөө нь мэдээлэл, цэрэг, худалдааны хөдөлгөөнийг холбож, зорчих болон мэдээ хүргэх ажлыг түргэсгэдэг байв.',
    answerKeyText: 'Өртөө нь мэдээлэл, цэрэг, худалдааны хөдөлгөөнийг холбож, зорчих болон мэдээ хүргэх ажлыг түргэсгэдэг байв.',
    explanation: 'Эзэнт гүрний уудам нутагт хааны зарлиг, элч төлөөлөгчийн мэдээ, худалдаа ба цэргийн холбоог хурдан шуурхай дамжуулах гол сүлжээ байсан.',
  },
  {
    id: 22,
    section: 'IV',
    type: 'short_list_2',
    prompt: 'Мөнх хааны хийсэн хоёр ажлыг бичнэ үү.',
    maxPoints: 2,
    correctAnswer: 'Хүн амын тооллого явуулсан; алба татвар, худалдааг журамласан; төрийн захиргааг шинэчлэн зохион байгуулсан.',
    answerKeyText: 'Жишээ нь: 1) Хүн амын тооллого явуулсан; 2) Алба татвар, худалдааг журамласан (эсвэл төрийн захиргааг шинэчлэн зохион байгуулсан).',
    explanation: 'Мөнх хаан хүн амын тооллого хийж, алба татвар ба худалдааг журамлан, төрийн захиргааг эмх цэгцэд оруулсан.',
  },
  {
    id: 23,
    section: 'IV',
    type: 'short_years',
    prompt: 'Японыг довтолсон онуудыг бичнэ үү.',
    maxPoints: 2,
    correctAnswer: '1274, 1281 он',
    answerKeyText: '1274, 1281 он.',
    explanation: 'Монгол-Юанийн цэрэг Япон руу 1274 болон 1281 онд хоёр удаа довтолсон.',
  },

  // Section V: Detailed Answer (24)
  {
    id: 24,
    section: 'V',
    type: 'khanates_4',
    prompt: 'Мөнх хааны дараа Монголын эзэнт гүрэн ямар дөрвөн улсад хуваагдсан бэ?',
    maxPoints: 4,
    correctAnswer: 'Их Юань улс, Цагаадайн улс, Алтан Ордны улс, Ил хаант улс',
    answerKeyText: '1. Их Юань улс · 2. Цагаадайн улс · 3. Алтан Ордны улс · 4. Ил хаант улс',
    explanation: 'Мөнх хааны дараа Монголын эзэнт гүрэн бие даасан дөрвөн их улс болон задарсан.',
  },
];

export const TOTAL_EXAM_POINTS = EXAM_QUESTIONS.reduce((sum, q) => sum + q.maxPoints, 0);
