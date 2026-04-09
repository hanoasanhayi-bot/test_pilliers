import { useState, useCallback } from 'react';
import { questions, ALL_STYLES } from '@/data/questions';
import type { ConflictStyle } from '@/data/questions';

export type Answers = Record<number, 'A' | 'B'>;

export interface StyleScore {
  style: ConflictStyle;
  count: number;
  percentage: number;
}

export function useQuiz() {
  const [answers, setAnswers] = useState<Answers>({});
  const [showResults, setShowResults] = useState(false);
  const [validationError, setValidationError] = useState(false);

  const totalQuestions = questions.length;
  const answeredCount = Object.keys(answers).length;
  const progress = Math.round((answeredCount / totalQuestions) * 100);

  const handleAnswer = useCallback((questionId: number, choice: 'A' | 'B') => {
    setAnswers(prev => ({ ...prev, [questionId]: choice }));
    setValidationError(false);
  }, []);

  const handleSubmit = useCallback(() => {
    if (answeredCount < totalQuestions) {
      setValidationError(true);
      return;
    }
    setShowResults(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [answeredCount, totalQuestions]);

  const handleReset = useCallback(() => {
    setAnswers({});
    setShowResults(false);
    setValidationError(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const computeScores = useCallback((): StyleScore[] => {
    const counts: Record<ConflictStyle, number> = {
      Compétition: 0,
      Compromis: 0,
      Évitement: 0,
      Accommodement: 0,
      Collaboration: 0,
    };

    questions.forEach(q => {
      const choice = answers[q.id];
      if (choice === 'A') counts[q.choiceA.style]++;
      else if (choice === 'B') counts[q.choiceB.style]++;
    });

    return ALL_STYLES.map(style => ({
      style,
      count: counts[style],
      percentage: Math.round((counts[style] / totalQuestions) * 100),
    })).sort((a, b) => b.percentage - a.percentage);
  }, [answers, totalQuestions]);

  const getDominantStyle = useCallback((scores: StyleScore[]): StyleScore => {
    return scores[0];
  }, []);

  return {
    answers,
    showResults,
    validationError,
    progress,
    answeredCount,
    totalQuestions,
    handleAnswer,
    handleSubmit,
    handleReset,
    computeScores,
    getDominantStyle,
  };
}
