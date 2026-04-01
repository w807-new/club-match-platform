import { THEMES } from '../../config/constants';

// ==================== Animated Background ====================
const BG_ORBS = [
  { color: 'rgba(99,102,241,0.08)', left: 10, top: 20 },
  { color: 'rgba(236,72,153,0.06)', left: 60, top: 50 },
  { color: 'rgba(16,185,129,0.07)', left: 30, top: 70 },
  { color: 'rgba(245,158,11,0.06)', left: 70, top: 10 },
  { color: 'rgba(139,92,246,0.07)', left: 15, top: 85 },
  { color: 'rgba(6,182,212,0.06)', left: 80, top: 40 },
];

export function AnimatedBg() {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 0, overflow: 'hidden', background: 'var(--gradient-bg)' }}>
      {BG_ORBS.map((orb, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${orb.color} 0%, transparent 70%)`,
            width: `${300 + i * 120}px`,
            height: `${300 + i * 120}px`,
            left: `${orb.left}%`,
            top: `${orb.top}%`,
            transform: 'translate(-50%, -50%)',
            animation: `float${i} ${12 + i * 3}s ease-in-out infinite`,
          }}
        />
      ))}
    </div>
  );
}

// ==================== Progress Bar ====================
export function ProgressBar({ step, total }) {
  return (
    <div style={{ display: 'flex', gap: '6px', marginBottom: '32px', padding: '0 20px' }}>
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            height: '4px',
            borderRadius: '2px',
            background: i <= step ? 'var(--gradient-primary)' : 'var(--progress-bg)',
            transition: 'all 0.5s cubic-bezier(0.4,0,0.2,1)',
          }}
        />
      ))}
    </div>
  );
}

// ==================== Match Ring ====================
export function MatchRing({ score, size = 80 }) {
  const r = (size - 8) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (score / 100) * c;
  const color = score >= 80 ? 'var(--success)' : score >= 60 ? 'var(--warning)' : 'var(--accent-primary)';

  return (
    <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--border-subtle)" strokeWidth="4" />
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth="4"
          strokeLinecap="round" strokeDasharray={c} strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1s ease-out' }}
        />
      </svg>
      <div
        className="text-mono"
        style={{
          position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontWeight: 700, fontSize: size * 0.25, color,
        }}
      >
        {score}%
      </div>
    </div>
  );
}

// ==================== Favorite Button ====================
export function FavoriteButton({ isFavorite, onToggle }) {
  return (
    <button
      className={`fav-btn ${isFavorite ? 'active' : ''}`}
      onClick={(e) => { e.stopPropagation(); onToggle(); }}
      title={isFavorite ? '取消收藏' : '收藏'}
    >
      {isFavorite ? '❤️' : '🤍'}
    </button>
  );
}

// ==================== Theme Toggle ====================
export function ThemeToggle({ isDark, onToggle }) {
  return (
    <button
      className="btn-ghost"
      onClick={onToggle}
      style={{ fontSize: '18px', padding: '4px 8px' }}
      title={isDark ? '切换亮色模式' : '切换暗色模式'}
    >
      {isDark ? '☀️' : '🌙'}
    </button>
  );
}
