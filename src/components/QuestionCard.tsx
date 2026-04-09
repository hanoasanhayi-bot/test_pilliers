/* ============================================================
   QuestionCard — بطاقة سؤال واحد
   ============================================================ */
import React from 'react';
import { Question, AnswerValue } from '../types';
import { ANSWER_OPTIONS } from '../data/pillars';
import './QuestionCard.css';

interface Props {
  question: Question;
  questionNumber: number;
  selectedValue?: AnswerValue;
  pillarColor: string;
  onAnswer: (questionId: string, value: AnswerValue) => void;
}

const QuestionCard: React.FC<Props> = ({
  question,
  questionNumber,
  selectedValue,
  pillarColor,
  onAnswer,
}) => {
  return (
    <div
      className={`question-card ${selectedValue !== undefined ? 'answered' : ''}`}
      style={{ '--pillar-color': pillarColor } as React.CSSProperties}
    >
      {/* رقم السؤال */}
      <div className="question-number" style={{ background: pillarColor }}>
        {questionNumber}
      </div>

      {/* نص السؤال */}
      <p className="question-text">{question.text}</p>

      {/* خيارات الإجابة */}
      <div className="answer-options">
        {ANSWER_OPTIONS.map((opt) => {
          const isSelected = selectedValue === opt.value;
          return (
            <button
              key={opt.value}
              className={`answer-btn ${isSelected ? 'selected' : ''} answer-val-${opt.value}`}
              onClick={() => onAnswer(question.id, opt.value)}
              aria-pressed={isSelected}
              style={
                isSelected
                  ? { borderColor: pillarColor, background: pillarColor }
                  : {}
              }
            >
              <span className="answer-icon">{opt.icon}</span>
              <span className="answer-label">{opt.label}</span>
            </button>
          );
        })}
      </div>

      {/* مؤشر الإجابة */}
      {selectedValue !== undefined && (
        <div className="answered-badge" style={{ color: pillarColor }}>
          ✓ تمت الإجابة
        </div>
      )}
    </div>
  );
};

export default QuestionCard;
