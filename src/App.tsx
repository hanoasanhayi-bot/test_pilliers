/* App.tsx — wrapper Vite: importe App depuis le projet CRA migré */
import React, { useState, useCallback, useEffect } from 'react';
import { PILLARS } from './data/pillars';
import { UserAnswers, AnswerValue, TestResult } from './types';
import {
  calculateResults,
  saveResults,
  loadSavedResults,
  clearResults,
  countAnswered,
  getTotalQuestions,
} from './utils/calculations';

import WelcomeScreen from './components/WelcomeScreen';
import ProgressBar from './components/ProgressBar';
import PillarSection from './components/PillarSection';
import Navigation from './components/Navigation';
import Results from './components/Results';

import './App.css';

type Screen = 'welcome' | 'quiz' | 'results';

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>('welcome');
  const [currentPillarIndex, setCurrentPillarIndex] = useState(0);
  const [answers, setAnswers] = useState<UserAnswers>({});
  const [result, setResult] = useState<TestResult | null>(null);
  const [savedAt, setSavedAt] = useState<string | undefined>(undefined);

  const totalQuestions = getTotalQuestions();

  useEffect(() => {
    const saved = loadSavedResults();
    if (saved) {
      setResult(saved.results);
      setSavedAt(saved.savedAt);
      setScreen('results');
    }
  }, []);

  const handleAnswer = useCallback((questionId: string, value: AnswerValue) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  }, []);

  const currentPillar = PILLARS[currentPillarIndex];
  const isPillarComplete = currentPillar.questions.every(
    (q) => answers[q.id] !== undefined
  );

  const handleNext = useCallback(() => {
    if (currentPillarIndex < PILLARS.length - 1) {
      setCurrentPillarIndex((i) => i + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentPillarIndex]);

  const handlePrev = useCallback(() => {
    if (currentPillarIndex > 0) {
      setCurrentPillarIndex((i) => i - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [currentPillarIndex]);

  const handleSubmit = useCallback(() => {
    const res = calculateResults(answers);
    setResult(res);
    saveResults(res);
    setSavedAt(new Date().toISOString());
    setScreen('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [answers]);

  const handleRestart = useCallback(() => {
    clearResults();
    setAnswers({});
    setCurrentPillarIndex(0);
    setResult(null);
    setSavedAt(undefined);
    setScreen('welcome');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleStart = useCallback(() => {
    setScreen('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  if (screen === 'welcome') return <WelcomeScreen onStart={handleStart} />;
  if (screen === 'results' && result)
    return <Results result={result} onRestart={handleRestart} savedAt={savedAt} />;

  return (
    <div className="app-quiz">
      <ProgressBar
        currentPillar={currentPillarIndex}
        totalPillars={PILLARS.length}
        answeredQuestions={countAnswered(answers)}
        totalQuestions={totalQuestions}
        pillarTitle={currentPillar.title}
        pillarIcon={currentPillar.icon}
      />
      <main className="quiz-main">
        <PillarSection
          key={currentPillar.id}
          pillar={currentPillar}
          answers={answers}
          onAnswer={handleAnswer}
          pillarIndex={currentPillarIndex}
          totalPillars={PILLARS.length}
        />
      </main>
      <Navigation
        currentIndex={currentPillarIndex}
        totalPillars={PILLARS.length}
        canProceed={isPillarComplete}
        onPrev={handlePrev}
        onNext={handleNext}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default App;
