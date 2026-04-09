/* ============================================================
   Navigation — أزرار التنقل بين الأعمدة
   ============================================================ */
import React from 'react';
import './Navigation.css';

interface Props {
  currentIndex: number;
  totalPillars: number;
  canProceed: boolean;
  onPrev: () => void;
  onNext: () => void;
  onSubmit: () => void;
}

const Navigation: React.FC<Props> = ({
  currentIndex,
  totalPillars,
  canProceed,
  onPrev,
  onNext,
  onSubmit,
}) => {
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === totalPillars - 1;

  return (
    <div className="nav-container">
      {/* زر السابق */}
      <button
        className="nav-btn prev-btn"
        onClick={onPrev}
        disabled={isFirst}
        aria-label="الانتقال للقسم السابق"
      >
        <span className="nav-arrow">→</span>
        <span>السابق</span>
      </button>

      {/* مؤشر الصفحة */}
      <span className="nav-indicator">
        {currentIndex + 1} / {totalPillars}
      </span>

      {/* زر التالي أو الإنهاء */}
      {isLast ? (
        <button
          className="nav-btn submit-btn"
          onClick={onSubmit}
          disabled={!canProceed}
          title={!canProceed ? 'الرجاء الإجابة على جميع الأسئلة' : ''}
        >
          <span>إنهاء الاختبار</span>
          <span className="nav-arrow">🏁</span>
        </button>
      ) : (
        <button
          className="nav-btn next-btn"
          onClick={onNext}
          disabled={!canProceed}
          title={!canProceed ? 'الرجاء الإجابة على جميع الأسئلة أولاً' : ''}
        >
          <span>التالي</span>
          <span className="nav-arrow">←</span>
        </button>
      )}
    </div>
  );
};

export default Navigation;
