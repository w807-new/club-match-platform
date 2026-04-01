import CLUBS from '../../data/clubs';
import { calculateMatch } from '../../utils/matching';
import { MatchRing, FavoriteButton } from '../common/index.jsx';

export function FavoritesPage({ favorites, profile, onViewClub, onBack, isFavorite, toggleFavorite }) {
  const favClubs = CLUBS
    .filter((c) => favorites.includes(c.id))
    .map((club) => {
      const match = profile ? calculateMatch(profile, club) : { score: 0, reasons: [] };
      return { club, ...match };
    });

  return (
    <div className="page-container" style={{ paddingBottom: '60px' }}>
      <button className="btn-ghost" onClick={onBack} style={{ marginBottom: '16px' }}>← 返回</button>
      <h2 className="heading-serif heading-sm" style={{ marginBottom: '8px' }}>我的收藏</h2>
      <p className="text-tertiary" style={{ marginBottom: '24px' }}>
        {favClubs.length > 0 ? `共收藏了 ${favClubs.length} 个社团` : '还没有收藏任何社团'}
      </p>

      {favClubs.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 0' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>💫</div>
          <p className="text-tertiary" style={{ marginBottom: '24px' }}>浏览社团时点击 🤍 即可收藏</p>
          <button className="btn btn-secondary" onClick={onBack}>去看看推荐</button>
        </div>
      ) : (
        <div className="club-grid">
          {favClubs.map((r) => (
            <div key={r.club.id} className="club-list-item" onClick={() => onViewClub(r.club)}>
              {profile && <MatchRing score={r.score} size={48} />}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, color: 'var(--text-heading)', fontSize: '14px', marginBottom: '4px' }}>
                  {r.club.name}
                </div>
                <div className="text-muted" style={{ fontSize: '12px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {r.club.desc.slice(0, 40)}...
                </div>
              </div>
              <FavoriteButton isFavorite={isFavorite(r.club.id)} onToggle={() => toggleFavorite(r.club.id)} />
              <span style={{ color: 'var(--text-disabled)', fontSize: '16px' }}>›</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
