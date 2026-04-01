import { useState, useEffect } from 'react';
import { ANIMATION_DELAY } from '../../config/constants';
import { MatchRing, FavoriteButton } from '../common/index.jsx';

export function ResultsPage({ results, onReset, onViewClub, onBrowse, onFavorites, isFavorite, toggleFavorite }) {
  const [show, setShow] = useState(false);
  useEffect(() => { setTimeout(() => setShow(true), ANIMATION_DELAY.RESULTS_SHOW); }, []);

  const topMatch = results[0];

  return (
    <div
      className="page-container"
      style={{
        paddingBottom: '60px',
        opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(20px)',
        transition: 'all 0.6s ease-out',
      }}
    >
      {/* Hero card */}
      <div className="card-elevated" style={{ background: 'var(--accent-bg)', borderColor: 'rgba(99,102,241,0.2)', marginBottom: '24px', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div className="text-tertiary" style={{ fontSize: '14px' }}>🏆 最佳匹配</div>
          <FavoriteButton isFavorite={isFavorite(topMatch.club.id)} onToggle={() => toggleFavorite(topMatch.club.id)} />
        </div>
        <h2 className="heading-serif" style={{ fontSize: '26px', fontWeight: 800, marginBottom: '12px' }}>{topMatch.club.name}</h2>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <MatchRing score={topMatch.score} size={100} />
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center', marginTop: '16px' }}>
          {topMatch.reasons.map((r, i) => (
            <span key={i} className="tag" style={{ background: 'var(--accent-bg)', color: 'var(--accent-light)' }}>{r}</span>
          ))}
        </div>
        <button className="btn btn-primary" style={{ marginTop: '20px', padding: '12px 32px' }} onClick={() => onViewClub(topMatch.club)}>
          查看详情 & 报名
        </button>
      </div>

      {/* Other recommendations */}
      <h3 className="text-tertiary" style={{ fontWeight: 600, marginBottom: '14px' }}>其他推荐社团</h3>
      {results.slice(1).map((r) => (
        <div key={r.club.id} className="club-list-item" onClick={() => onViewClub(r.club)}>
          <MatchRing score={r.score} size={52} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 600, color: 'var(--text-heading)', fontSize: '15px', marginBottom: '4px' }}>{r.club.name}</div>
            <div className="text-muted" style={{ fontSize: '12px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {r.reasons[0] || r.club.desc.slice(0, 30)}
            </div>
          </div>
          <FavoriteButton isFavorite={isFavorite(r.club.id)} onToggle={() => toggleFavorite(r.club.id)} />
          <span style={{ color: 'var(--text-disabled)', fontSize: '18px' }}>›</span>
        </div>
      ))}

      <div style={{ display: 'flex', gap: '10px', marginTop: '24px' }}>
        <button className="btn btn-secondary btn-full" onClick={onBrowse}>浏览全部社团</button>
        <button className="btn btn-secondary btn-full" onClick={onReset}>重新测试</button>
      </div>
    </div>
  );
}
