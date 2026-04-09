// ============================================================
//  Types — اختبار الأعمدة السبعة للحياة
// ============================================================

/** قيمة إجابة سؤال واحد */
export type AnswerValue = 2 | 1 | 0;

/** خيارات الإجابة */
export interface AnswerOption {
  label: string;   // نص الزر
  icon: string;    // رمز تعبيري
  value: AnswerValue;
}

/** سؤال واحد */
export interface Question {
  id: string;
  text: string;
}

/** عمود (ركيزة) واحدة */
export interface Pillar {
  id: string;
  title: string;        // الاسم بالعربية
  subtitle: string;     // الاسم بالفرنسية / الوصف القصير
  icon: string;         // رمز تعبيري
  color: string;        // لون CSS
  questions: Question[];
}

/** إجابات المستخدم — مفتاح: id السؤال، قيمة: AnswerValue */
export type UserAnswers = Record<string, AnswerValue>;

/** نتيجة عمود واحد */
export interface PillarResult {
  pillarId: string;
  title: string;
  icon: string;
  color: string;
  score: number;
  maxScore: number;
  percentage: number;
  level: 'high' | 'medium' | 'low';
  feedback: string;
}

/** النتيجة الإجمالية */
export interface TestResult {
  pillarResults: PillarResult[];
  totalScore: number;
  totalMaxScore: number;
  totalPercentage: number;
  strongestPillar: PillarResult;
  weakestPillar: PillarResult;
  overallLevel: 'high' | 'medium' | 'low';
  overallFeedback: string;
}
