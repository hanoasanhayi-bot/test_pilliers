// ============================================================
//  دوال المساعدة — حساب النتائج وتحليلها
// ============================================================
import { PILLARS, MAX_POINTS_PER_QUESTION } from '../data/pillars';
import { UserAnswers, PillarResult, TestResult } from '../types';

/** تحديد مستوى النتيجة */
export function getLevel(percentage: number): 'high' | 'medium' | 'low' {
  if (percentage >= 70) return 'high';
  if (percentage >= 40) return 'medium';
  return 'low';
}

/** رسالة تحليل حسب المستوى */
export function getFeedback(level: 'high' | 'medium' | 'low', pillarTitle: string): string {
  switch (level) {
    case 'high':
      return `أنت متوازن في ${pillarTitle} — استمر على هذا المسار المتميز وشارك تجربتك مع الآخرين.`;
    case 'medium':
      return `يمكنك تحسين ${pillarTitle} — لديك قاعدة جيدة، وبعض الجهد الواعي سيُحقق فارقاً كبيراً.`;
    case 'low':
      return `${pillarTitle} يحتاج إلى اهتمام كبير — هذا مجال نمو مهم، وكل خطوة صغيرة نحوه تُحسب.`;
  }
}

/** الرسالة الإجمالية */
export function getOverallFeedback(percentage: number): string {
  if (percentage >= 70)
    return 'مبروك! أنت في مستوى رائع من التوازن الشامل في حياتك. حافظ على هذا الانسجام وواصل رحلة نموك.';
  if (percentage >= 40)
    return 'أنت على الطريق الصحيح! بعض الأعمدة تحتاج إلى مزيد من الاهتمام لتصل إلى توازن حقيقي وشامل.';
  return 'حياتك تحتاج إلى مراجعة شاملة. لا تيأس — التغيير ممكن دائماً، وهذا الاختبار هو بداية وعيك بنفسك.';
}

/** حساب نتيجة كل عمود والنتيجة الإجمالية */
export function calculateResults(answers: UserAnswers): TestResult {
  const pillarResults: PillarResult[] = PILLARS.map((pillar) => {
    const maxScore = pillar.questions.length * MAX_POINTS_PER_QUESTION;
    const score = pillar.questions.reduce((sum, q) => sum + (answers[q.id] ?? 0), 0);
    const percentage = Math.round((score / maxScore) * 100);
    const level = getLevel(percentage);

    return {
      pillarId: pillar.id,
      title: pillar.title,
      icon: pillar.icon,
      color: pillar.color,
      score,
      maxScore,
      percentage,
      level,
      feedback: getFeedback(level, pillar.title),
    };
  });

  const totalScore = pillarResults.reduce((s, p) => s + p.score, 0);
  const totalMaxScore = pillarResults.reduce((s, p) => s + p.maxScore, 0);
  const totalPercentage = Math.round((totalScore / totalMaxScore) * 100);
  const overallLevel = getLevel(totalPercentage);

  const sorted = [...pillarResults].sort((a, b) => b.percentage - a.percentage);
  const strongestPillar = sorted[0];
  const weakestPillar = sorted[sorted.length - 1];

  return {
    pillarResults,
    totalScore,
    totalMaxScore,
    totalPercentage,
    strongestPillar,
    weakestPillar,
    overallLevel,
    overallFeedback: getOverallFeedback(totalPercentage),
  };
}

/** حفظ النتيجة في localStorage */
export function saveResults(results: TestResult): void {
  try {
    localStorage.setItem(
      'sevenpillars_results',
      JSON.stringify({ results, savedAt: new Date().toISOString() })
    );
  } catch (_) {}
}

/** قراءة النتيجة من localStorage */
export function loadSavedResults(): { results: TestResult; savedAt: string } | null {
  try {
    const raw = localStorage.getItem('sevenpillars_results');
    return raw ? JSON.parse(raw) : null;
  } catch (_) {
    return null;
  }
}

/** حذف النتيجة من localStorage */
export function clearResults(): void {
  try {
    localStorage.removeItem('sevenpillars_results');
  } catch (_) {}
}

/** حساب عدد الأسئلة المجابة */
export function countAnswered(answers: UserAnswers): number {
  return Object.keys(answers).length;
}

/** الحصول على العدد الكلي للأسئلة */
export function getTotalQuestions(): number {
  return PILLARS.reduce((s, p) => s + p.questions.length, 0);
}
