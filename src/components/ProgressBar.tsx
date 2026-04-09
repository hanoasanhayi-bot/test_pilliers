/* ============================================================
   ProgressBar — شريط التقدم العلوي
   ============================================================ */
import React from 'react';
import './ProgressBar.css';

interface Props {
  currentPillar: number;   // (0-based)
  totalPillars: number;
  answeredQuestions: number;
  totalQuestions: number;
  pillarTitle: string;
  pillarIcon: string;
}

const ProgressBar: React.FC<Props> = ({
  currentPillar,
  totalPillars,
  answeredQuestions,
  totalQuestions,
  pillarTitle,
  pillarIcon,
}) => {
  const sectionPct = Math.round(((currentPillar + 1) / totalPillars) * 100);
  const answerPct = Math.round((answeredQuestions / totalQuestions) * 100);

  return (
    <div className="progress-container">
      {/* ── معلومات القسم الحالي ── */}
      <div className="progress-header">
        <div className="progress-section-info">
          <span className="progress-icon">{pillarIcon}</span>
          <span className="progress-section-name">{pillarTitle}</span>
        </div>
        <div className="progress-counters">
          <span className="progress-step">
            القسم {currentPillar + 1} من {totalPillars}
          </span>
          <span className="progress-divider">|</span>
          <span className="progress-answered">
            {answeredQuestions} / {totalQuestions} إجابة
          </span>
        </div>
      </div>

      {/* ── شريط القسم ── */}
      <div className="progress-track">
        <div
          className="progress-fill section-fill"
          style={{ width: `${sectionPct}%` }}
          role="progressbar"
          aria-valuenow={sectionPct}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>

      {/* ── شريط الإجابات الكلية ── */}
      <div className="progress-track thin">
        <div
          className="progress-fill answer-fill"
          style={{ width: `${answerPct}%` }}
        />
      </div>

      <p className="progress-label">{answerPct}% من الاختبار مكتمل</p>

      {/* ── نقاط الأعمدة ── */}
      <div className="pillar-dots">
        {Array.from({ length: totalPillars }).map((_, i) => (
          <div
            key={i}
            className={`pillar-dot ${
              i < currentPillar ? 'done' : i === currentPillar ? 'active' : ''
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ProgressBar;
