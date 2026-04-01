import { ThemeToggle } from '../common/index.jsx';

export function NavBar({ isDark, onToggleTheme, showFavLink, onFavClick, favCount }) {
  return (
    <div
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '12px 24px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'var(--nav-bg)',
      }}
    >
      <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '1px' }}>
        🧭 社团智能匹配
      </span>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        {showFavLink && (
          <button
            className="btn-ghost"
            onClick={onFavClick}
            style={{ fontSize: '14px', display: 'flex', alignItems: 'center', gap: '4px' }}
          >
            ❤️{favCount > 0 && <span style={{ fontSize: '12px', color: 'var(--danger)' }}>{favCount}</span>}
          </button>
        )}
        <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
      </div>
    </div>
  );
}
