import { motion, AnimatePresence } from 'framer-motion';
import { useQuiz } from '@/hooks/useQuiz';
import { questions, styleDescriptions } from '@/data/questions';
import {
  QuestionCard,
  ProgressBar,
  ValidationMessage,
  StyleResultBar,
  UnansweredBadge,
  QuizHeader,
} from '@/components/QuizComponents';
import { springPresets } from '@/lib/motion';

const Index = () => {
  const {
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
  } = useQuiz();

  const scores = showResults ? computeScores() : [];
  const dominantStyle = showResults ? getDominantStyle(scores) : null;

  const unansweredIds = questions
    .filter(q => !answers[q.id])
    .map(q => q.id);

  const scrollToQuestion = (id: number) => {
    document.getElementById(`question-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence mode="wait">
        {!showResults ? (
          <motion.div
            key="quiz"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={springPresets.gentle}
          >
            {/* Progress Bar */}
            <ProgressBar progress={progress} answered={answeredCount} total={totalQuestions} />

            <div className="max-w-2xl mx-auto px-4 pb-16">
              {/* Header */}
              <QuizHeader />

              {/* Questions */}
              <div className="space-y-4">
                {questions.map((question, index) => (
                  <QuestionCard
                    key={question.id}
                    question={question}
                    selectedChoice={answers[question.id]}
                    onAnswer={handleAnswer}
                    index={index}
                  />
                ))}
              </div>

              {/* Submit section */}
              <div className="mt-8 space-y-4">
                <ValidationMessage
                  show={validationError}
                  answered={answeredCount}
                  total={totalQuestions}
                />

                {validationError && (
                  <UnansweredBadge
                    questionIds={unansweredIds}
                    onScrollToQuestion={scrollToQuestion}
                  />
                )}

                <motion.button
                  onClick={handleSubmit}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  transition={springPresets.snappy}
                  className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-bold text-base shadow-[0_4px_16px_color-mix(in_srgb,var(--primary)_40%,transparent)] hover:shadow-[0_8px_24px_color-mix(in_srgb,var(--primary)_50%,transparent)] transition-shadow duration-200 cursor-pointer"
                >
                  Voir mon résultat →
                </motion.button>

                <p className="text-center text-xs text-muted-foreground">
                  {answeredCount < totalQuestions
                    ? `${totalQuestions - answeredCount} question${totalQuestions - answeredCount > 1 ? 's' : ''} restante${totalQuestions - answeredCount > 1 ? 's' : ''}`
                    : '✓ Toutes les questions ont été répondues'
                  }
                </p>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={springPresets.gentle}
          >
            <div className="max-w-2xl mx-auto px-4 pb-16 pt-8">
              {/* Results header */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={springPresets.gentle}
                className="text-center mb-8"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold uppercase tracking-wide mb-4">
                  <span>✨</span>
                  <span>Vos résultats</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
                  Votre profil de gestion des conflits
                </h2>
                <p className="text-muted-foreground">
                  Basé sur vos {totalQuestions} réponses
                </p>
              </motion.div>

              {/* Dominant style card */}
              {dominantStyle && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ ...springPresets.bouncy, delay: 0.1 }}
                  className="mb-6 p-6 rounded-2xl text-white relative overflow-hidden"
                  style={{
                    background: 'linear-gradient(135deg, var(--primary) 0%, color-mix(in srgb, var(--primary) 85%, black) 60%, color-mix(in srgb, var(--primary) 65%, black) 100%)',
                    boxShadow: '0 8px 32px color-mix(in srgb, var(--primary) 45%, transparent)',
                  }}
                >
                  <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10 bg-white -translate-y-1/2 translate-x-1/2" />
                  <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full opacity-10 bg-white translate-y-1/2 -translate-x-1/2" />

                  <div className="relative">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-3xl">{styleDescriptions[dominantStyle.style].icon}</span>
                      <div>
                        <p className="text-white/70 text-xs font-semibold uppercase tracking-wide">Style dominant</p>
                        <h3 className="text-2xl font-bold text-white">{dominantStyle.style}</h3>
                      </div>
                      <span className="ml-auto text-3xl font-bold font-mono text-white/90">
                        {dominantStyle.percentage}%
                      </span>
                    </div>
                    <p className="text-white/85 text-sm leading-relaxed mb-3">
                      {styleDescriptions[dominantStyle.style].description}
                    </p>
                    <div className="bg-white/10 rounded-lg px-4 py-3 border border-white/20">
                      <p className="text-white/70 text-xs font-semibold uppercase tracking-wide mb-1">Points forts</p>
                      <p className="text-white text-sm font-medium">
                        {styleDescriptions[dominantStyle.style].strengths}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* All style scores */}
              <div className="space-y-3 mb-8">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">
                  Répartition complète
                </h3>
                {scores.map((score, index) => (
                  <StyleResultBar
                    key={score.style}
                    style={score.style}
                    percentage={score.percentage}
                    isDominant={index === 0}
                    delay={index * 0.08}
                  />
                ))}
              </div>

              {/* Style legend */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mb-8 p-5 rounded-xl bg-muted border border-border"
              >
                <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                  <span>📖</span>
                  <span>À propos de vos styles</span>
                </h3>
                <div className="space-y-3">
                  {scores.slice(0, 3).map(score => (
                    <div key={score.style} className="flex items-start gap-3">
                      <span className="text-lg mt-0.5 flex-shrink-0">{styleDescriptions[score.style].icon}</span>
                      <div>
                        <p className="text-sm font-semibold text-foreground">{score.style}</p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {styleDescriptions[score.style].description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Reset button */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="space-y-3"
              >
                <button
                  onClick={handleReset}
                  className="w-full py-4 rounded-xl bg-muted border-2 border-border text-foreground font-bold text-base hover:bg-secondary hover:border-primary/30 transition-all duration-200 cursor-pointer"
                >
                  🔄 Recommencer le test
                </button>
                <p className="text-center text-xs text-muted-foreground">
                  Inspiré du modèle Thomas-Kilmann (TKI) — Test à des fins éducatives uniquement.
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;
