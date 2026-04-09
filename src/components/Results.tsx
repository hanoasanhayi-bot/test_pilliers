/* ============================================================
   Results — صفحة النتائج الشاملة
   ============================================================ */
import React from 'react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  CartesianGrid,
} from 'recharts';
import { TestResult } from '../types';
import './Results.css';

interface Props {
  result: TestResult;
  onRestart: () => void;
  savedAt?: string;
}

/* ── مكوّن بطاقة عمود واحد ── */
const PillarCard: React.FC<{
  icon: string;
  title: string;
  score: number;
  maxScore: number;
  percentage: number;
  color: string;
  level: 'high' | 'medium' | 'low';
  feedback: string;
}> = ({ icon, title, score, maxScore, percentage, color, level, feedback }) => {
  const levelLabel = level === 'high' ? 'ممتاز' : level === 'medium' ? 'متوسط' : 'يحتاج تحسين';
  const levelClass = `level-badge level-${level}`;

  return (
    <div className="pillar-result-card" style={{ '--pillar-color': color } as React.CSSProperties}>
      <div className="prc-header">
        <div className="prc-icon-wrap" style={{ background: color }}>
          <span>{icon}</span>
        </div>
        <div className="prc-info">
          <h3 className="prc-title">{title}</h3>
          <span className={levelClass}>{levelLabel}</span>
        </div>
        <div className="prc-score">
          <span className="prc-num" style={{ color }}>
            {score}
          </span>
          <span className="prc-denom">/{maxScore}</span>
        </div>
      </div>

      {/* شريط التقدم */}
      <div className="prc-bar-track">
        <div
          className="prc-bar-fill"
          style={{ width: `${percentage}%`, background: color }}
        />
        <span className="prc-pct">{percentage}%</span>
      </div>

      <p className="prc-feedback">{feedback}</p>
    </div>
  );
};

/* ── توليد بيانات المخطط ── */
function buildRadarData(result: TestResult) {
  return result.pillarResults.map((p) => ({
    subject: p.title,
    value: p.percentage,
    fullMark: 100,
  }));
}

function buildBarData(result: TestResult) {
  return result.pillarResults.map((p) => ({
    name: p.title,
    score: p.percentage,
    color: p.color,
  }));
}

/* ── مكوّن tooltip مخصص ── */
const CustomTooltip: React.FC<{
  active?: boolean;
  payload?: Array<{ value: number; payload: { color: string } }>;
  label?: string;
}> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="custom-tooltip">
        <p className="ct-label">{label}</p>
        <p className="ct-value" style={{ color: payload[0].payload.color }}>
          {payload[0].value}%
        </p>
      </div>
    );
  }
  return null;
};

/* ── المكوّن الرئيسي ── */
const Results: React.FC<Props> = ({ result, onRestart, savedAt }) => {
  const radarData = buildRadarData(result);
  const barData = buildBarData(result);
  const overallClass = `overall-badge overall-${result.overallLevel}`;

  return (
    <div className="results-page">
      {/* ════ رأس الصفحة ════ */}
      <header className="results-hero">
        <div className="results-hero-inner">
          <h1 className="results-main-title">📊 نتائج اختبارك</h1>
          <p className="results-subtitle">اختبار الأعمدة السبعة للحياة</p>
          {savedAt && (
            <p className="results-saved">
              💾 تم حفظ النتيجة بتاريخ{' '}
              {new Date(savedAt).toLocaleDateString('ar-EG', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          )}
        </div>
      </header>

      <div className="results-content">
        {/* ════ النتيجة الإجمالية ════ */}
        <section className="total-score-section">
          <div className="total-score-card">
            <div className="total-circle">
              <svg viewBox="0 0 120 120" className="total-svg">
                <circle cx="60" cy="60" r="54" className="circle-track" />
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  className="circle-progress"
                  strokeDasharray={`${(result.totalPercentage / 100) * 339} 339`}
                  transform="rotate(-90 60 60)"
                />
              </svg>
              <div className="total-score-inner">
                <span className="total-pct">{result.totalPercentage}%</span>
                <span className="total-pts">
                  {result.totalScore}/{result.totalMaxScore}
                </span>
              </div>
            </div>
            <div className="total-info">
              <h2 className="total-title">النتيجة الإجمالية</h2>
              <span className={overallClass}>
                {result.overallLevel === 'high'
                  ? '🏆 مستوى ممتاز'
                  : result.overallLevel === 'medium'
                  ? '⚡ مستوى متوسط'
                  : '🌱 يحتاج اهتماماً'}
              </span>
              <p className="total-feedback">{result.overallFeedback}</p>
            </div>
          </div>
        </section>

        {/* ════ أقوى / أضعف عمود ════ */}
        <section className="highlights-section">
          <div className="highlight-card strongest">
            <div className="highlight-icon">🏆</div>
            <div>
              <p className="highlight-label">أقوى عمود لديك</p>
              <p className="highlight-name" style={{ color: result.strongestPillar.color }}>
                {result.strongestPillar.icon} {result.strongestPillar.title}
              </p>
              <p className="highlight-pct">{result.strongestPillar.percentage}%</p>
            </div>
          </div>
          <div className="highlight-card weakest">
            <div className="highlight-icon">🌱</div>
            <div>
              <p className="highlight-label">أكثر عمود يحتاج تطويراً</p>
              <p className="highlight-name" style={{ color: result.weakestPillar.color }}>
                {result.weakestPillar.icon} {result.weakestPillar.title}
              </p>
              <p className="highlight-pct">{result.weakestPillar.percentage}%</p>
            </div>
          </div>
        </section>

        {/* ════ مخطط الرادار ════ */}
        <section className="chart-section">
          <h2 className="section-title">🕸️ خريطة أعمدتك السبعة</h2>
          <div className="radar-wrap">
            <ResponsiveContainer width="100%" height={340}>
              <RadarChart data={radarData} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fontSize: 13, fontFamily: 'Tajawal, sans-serif', fill: '#374151' }}
                />
                <Radar
                  name="النتيجة"
                  dataKey="value"
                  stroke="#6366f1"
                  fill="#6366f1"
                  fillOpacity={0.25}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* ════ مخطط الأعمدة ════ */}
        <section className="chart-section">
          <h2 className="section-title">📊 نتيجة كل عمود</h2>
          <div className="bar-wrap">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart
                data={barData}
                margin={{ top: 10, right: 10, left: -10, bottom: 40 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11, fontFamily: 'Tajawal, sans-serif', fill: '#374151' }}
                  angle={-20}
                  textAnchor="end"
                  interval={0}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fontSize: 11, fontFamily: 'Tajawal, sans-serif' }}
                  tickFormatter={(v) => `${v}%`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                  {barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* ════ بطاقات الأعمدة ════ */}
        <section className="pillars-detail-section">
          <h2 className="section-title">🔍 التحليل التفصيلي</h2>
          <div className="pillars-grid">
            {result.pillarResults.map((p) => (
              <PillarCard
                key={p.pillarId}
                icon={p.icon}
                title={p.title}
                score={p.score}
                maxScore={p.maxScore}
                percentage={p.percentage}
                color={p.color}
                level={p.level}
                feedback={p.feedback}
              />
            ))}
          </div>
        </section>

        {/* ════ زر إعادة الاختبار ════ */}
        <div className="restart-section">
          <button className="restart-btn" onClick={onRestart}>
            🔄 إعادة الاختبار
          </button>
        </div>
      </div>
    </div>
  );
};

export default Results;
