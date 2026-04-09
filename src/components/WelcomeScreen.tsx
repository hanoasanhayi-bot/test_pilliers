/* ============================================================
   WelcomeScreen — شاشة الترحيب
   ============================================================ */
import React from 'react';
import { PILLARS } from '../data/pillars';
import './WelcomeScreen.css';

interface Props {
  onStart: () => void;
}

const WelcomeScreen: React.FC<Props> = ({ onStart }) => {
  return (
    <div className="welcome-page">
      <div className="welcome-card">
        {/* ── الشعار ── */}
        <div className="welcome-logo">🌟</div>

        <h1 className="welcome-title">اختبار الأعمدة السبعة للحياة</h1>
        <p className="welcome-subtitle">
          اكتشف مستوى توازنك في الجوانب السبعة الأساسية لحياة متكاملة وسعيدة
        </p>

        {/* ── قائمة الأعمدة ── */}
        <div className="welcome-pillars">
          {PILLARS.map((p, i) => (
            <div
              key={p.id}
              className="welcome-pillar-item"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <span
                className="wpi-icon"
                style={{ background: p.color + '22', color: p.color }}
              >
                {p.icon}
              </span>
              <div className="wpi-text">
                <span className="wpi-title">{p.title}</span>
                <span className="wpi-sub">{p.subtitle}</span>
              </div>
            </div>
          ))}
        </div>

        {/* ── تعليمات ── */}
        <div className="welcome-instructions">
          <h2>📋 كيف تعمل؟</h2>
          <ul>
            <li>يتكون الاختبار من <strong>7 أعمدة</strong> و <strong>42 سؤالاً</strong></li>
            <li>لكل سؤال ثلاثة خيارات: <strong>نعم (2 نقطة)</strong> — <strong>أحياناً (1 نقطة)</strong> — <strong>لا (0 نقطة)</strong></li>
            <li>أجب بصدق دون تفكير مطوّل، الإجابة الأولى هي الأدق</li>
            <li>ستحصل على تحليل شامل لكل عمود في النهاية</li>
          </ul>
        </div>

        <button className="start-btn" onClick={onStart}>
          🚀 ابدأ الاختبار الآن
        </button>

        <p className="welcome-note">
          ⏱️ الوقت المقدر: 8-12 دقيقة
        </p>
      </div>
    </div>
  );
};

export default WelcomeScreen;
