/* ============================================================
   PillarSection — صفحة عمود كاملة
   ============================================================ */
import React from 'react';
import { Pillar, UserAnswers, AnswerValue } from '../types';
import QuestionCard from './QuestionCard';
import './PillarSection.css';

interface Props {
  pillar: Pillar;
  answers: UserAnswers;
  onAnswer: (questionId: string, value: AnswerValue) => void;
  pillarIndex: number;
  totalPillars: number;
}

const PillarSection: React.FC<Props> = ({
  pillar,
  answers,
  onAnswer,
  pillarIndex,
  totalPillars,
}) => {
  const answeredCount = pillar.questions.filter(
    (q) => answers[q.id] !== undefined
  ).length;
  const allAnswered = answeredCount === pillar.questions.length;

  return (
    <section className="pillar-section" aria-label={pillar.title}>
      {/* ── رأس العمود ── */}
      <div
        className="pillar-header"
        style={{ '--pillar-color': pillar.color } as React.CSSProperties}
      >
        <div className="pillar-header-content">
          <div className="pillar-icon-wrap" style={{ background: pillar.color }}>
            <span className="pillar-big-icon">{pillar.icon}</span>
          </div>
          <div className="pillar-meta">
            <p className="pillar-subtitle">{pillar.subtitle}</p>
            <h2 className="pillar-title">{pillar.title}</h2>
            <p className="pillar-counter">
              {answeredCount} / {pillar.questions.length} سؤال مجاب
            </p>
          </div>
        </div>

        {/* شريط تقدم العمود */}
        <div className="pillar-mini-progress">
          <div
            className="pillar-mini-fill"
            style={{
              width: `${Math.round((answeredCount / pillar.questions.length) * 100)}%`,
              background: pillar.color,
            }}
          />
        </div>

        {allAnswered && (
          <div className="pillar-complete-badge">
            ✅ أجبت على جميع أسئلة هذا القسم
          </div>
        )}
      </div>

      {/* ── الأسئلة ── */}
      <div className="questions-list">
        {pillar.questions.map((q, idx) => (
          <QuestionCard
            key={q.id}
            question={q}
            questionNumber={idx + 1}
            selectedValue={answers[q.id]}
            pillarColor={pillar.color}
            onAnswer={onAnswer}
          />
        ))}
      </div>

      {/* ── ملاحظة إذا لم تُكتمل الإجابات ── */}
      {!allAnswered && (
        <p className="unanswered-hint">
          ⚠️ الرجاء الإجابة على جميع الأسئلة قبل الانتقال
        </p>
      )}
    </section>
  );
};

export default PillarSection;
