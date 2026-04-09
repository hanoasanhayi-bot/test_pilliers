import { motion } from 'framer-motion';
import type { Question } from '@/data/questions';
import type { Answers } from '@/hooks/useQuiz';
import { springPresets } from '@/lib/motion';

interface QuestionCardProps {
  question: Question;
  selectedChoice: 'A' | 'B' | undefined;
  onAnswer: (questionId: number, choice: 'A' | 'B') => void;
  index: number;
}

export function QuestionCard({ question, selectedChoice, onAnswer, index }: QuestionCardProps) {
  const choices = [
    { key: 'A' as const, text: question.choiceA.text },
    { key: 'B' as const, text: question.choiceB.text },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ ...springPresets.gentle, delay: index * 0.04 }}
      className="bg-card rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow duration-200"
      id={`question-${question.id}`}
    >
      <div className="p-5 sm:p-6">
        {/* Question header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-semibold flex items-center justify-center font-mono">
            {question.id}
          </span>
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
            Situation {question.id}
          </h3>
          {selectedChoice && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={springPresets.bouncy}
              className="ml-auto w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center"
            >
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M1.5 5L3.5 7.5L8.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.span>
          )}
        </div>

        {/* Choices */}
        <div className="space-y-3">
          {choices.map(choice => {
            const isSelected = selectedChoice === choice.key;
            return (
              <motion.button
                key={choice.key}
                onClick={() => onAnswer(question.id, choice.key)}
                whileHover={{ scale: 1.005 }}
                whileTap={{ scale: 0.995 }}
                transition={springPresets.snappy}
                className={`
                  w-full text-left px-4 py-3.5 rounded-lg border-2 transition-all duration-200 cursor-pointer
                  flex items-start gap-3 min-h-[44px]
                  ${isSelected
                    ? 'border-primary bg-primary text-primary-foreground shadow-[0_2px_12px_color-mix(in_srgb,var(--primary)_30%,transparent)]'
                    : 'border-border bg-background text-foreground hover:border-primary/50 hover:bg-accent'
                  }
                `}
                aria-pressed={isSelected}
              >
                <span className={`
                  flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold mt-0.5
                  transition-all duration-200
                  ${isSelected
                    ? 'border-primary-foreground/60 bg-primary-foreground/20 text-primary-foreground'
                    : 'border-muted-foreground/40 text-muted-foreground'
                  }
                `}>
                  {choice.key}
                </span>
                <span className="text-sm leading-relaxed font-medium">
                  {choice.text}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

// ProgressBar component
interface ProgressBarProps {
  progress: number;
  answered: number;
  total: number;
}

export function ProgressBar({ progress, answered, total }: ProgressBarProps) {
  return (
    <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-sm border-b border-border py-3 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Progression
          </span>
          <span className="text-xs font-semibold text-primary">
            {answered} / {total} réponses
          </span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-primary rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={springPresets.gentle}
          />
        </div>
      </div>
    </div>
  );
}

// ValidationMessage component
interface ValidationMessageProps {
  show: boolean;
  answered: number;
  total: number;
}

export function ValidationMessage({ show, answered, total }: ValidationMessageProps) {
  const remaining = total - answered;

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : -8 }}
      transition={springPresets.snappy}
      className={`overflow-hidden transition-all duration-300 ${show ? 'max-h-20' : 'max-h-0'}`}
      aria-live="polite"
    >
      <div className="bg-amber-50 border border-amber-200 text-amber-800 rounded-xl px-4 py-3 text-sm font-medium flex items-center gap-2">
        <span className="text-base">⚠️</span>
        <span>
          Il reste <strong>{remaining} question{remaining > 1 ? 's' : ''}</strong> sans réponse.
          Veuillez répondre à toutes les questions avant de soumettre.
        </span>
      </div>
    </motion.div>
  );
}

// StyleResultBar component
interface StyleResultBarProps {
  style: string;
  percentage: number;
  isDominant: boolean;
  delay: number;
}

export function StyleResultBar({ style, percentage, isDominant, delay }: StyleResultBarProps) {
  const styleColors: Record<string, string> = {
    'Compétition': 'bg-red-500',
    'Compromis': 'bg-amber-500',
    'Évitement': 'bg-teal-500',
    'Accommodement': 'bg-yellow-400',
    'Collaboration': 'bg-primary',
  };

  const barColor = styleColors[style] || 'bg-primary';

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ ...springPresets.gentle, delay }}
      className={`p-4 rounded-xl border-2 transition-all duration-200 ${isDominant ? 'border-primary bg-accent' : 'border-border bg-card'}`}
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          {isDominant && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ ...springPresets.bouncy, delay: delay + 0.2 }}
              className="text-primary text-lg"
            >
              ★
            </motion.span>
          )}
          <span className={`font-semibold text-sm ${isDominant ? 'text-primary' : 'text-foreground'}`}>
            {style}
          </span>
        </div>
        <span className={`font-bold text-lg font-mono ${isDominant ? 'text-primary' : 'text-muted-foreground'}`}>
          {percentage}%
        </span>
      </div>
      <div className="h-2.5 bg-muted rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${barColor}`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ ...springPresets.smooth, delay: delay + 0.1 }}
        />
      </div>
    </motion.div>
  );
}

// UnansweredBadge
interface UnansweredBadgeProps {
  questionIds: number[];
  onScrollToQuestion: (id: number) => void;
}

export function UnansweredBadge({ questionIds, onScrollToQuestion }: UnansweredBadgeProps) {
  if (questionIds.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-2 mt-2">
      {questionIds.map(id => (
        <button
          key={id}
          onClick={() => onScrollToQuestion(id)}
          className="px-2.5 py-0.5 text-xs font-semibold bg-amber-100 text-amber-700 border border-amber-200 rounded-full hover:bg-amber-200 transition-colors cursor-pointer"
        >
          Q{id}
        </button>
      ))}
    </div>
  );
}

// QuizHeader
export function QuizHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={springPresets.gentle}
      className="text-center py-8 sm:py-10 px-4"
    >
      <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-semibold uppercase tracking-wide mb-4">
        <span>🧭</span>
        <span>Test de Gestion des Conflits</span>
      </div>
      <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3 leading-tight">
        Quel est votre style <span className="text-primary">face aux conflits</span> ?
      </h1>
      <p className="text-muted-foreground text-base max-w-xl mx-auto leading-relaxed">
        Répondez aux 15 situations suivantes en choisissant la réponse qui vous correspond le mieux. 
        Inspiré du modèle Thomas-Kilmann.
      </p>
    </motion.div>
  );
}

// AnswersMap props alias
export type { Answers };
