import { useState } from 'react';
import { INTEREST_TAGS } from '../../data/formData';
import CLUBS from '../../data/clubs';
import { calculateMatch } from '../../utils/matching';
import { MatchRing, FavoriteButton } from '../common/index.jsx';

export function BrowsePage({ profile, onViewClub, onBack, isFavorite, toggleFavorite }) {
  const [search, setSearch] = useState('');
  const [filterTag, setFilterTag] = useState(null);

  const filtered = CLUBS
    .filter((c) => {
      const matchesSearch = !search || c.name.includes(search) || c.desc.includes(search);
      const matchesTag = !filterTag || c.tags.includes(filterTag);
      return matchesSearch && matchesTag;
    })
    .map((club) => {
      const match = profile ? calculateMatch(profile, club) : { score: 0, reasons: [] };
      return { club, ...match };
    })
    .sort((a, b) => b.score - a.score);

  return (
    <div className="page-container browse-page" style={{ paddingBottom: '60px' }}>
      <button className="btn-ghost" onClick={onBack} style={{ marginBottom: '16px' }}>← 返回推荐</button>
      <h2 className="heading-serif heading-sm" style={{ marginBottom: '16px' }}>全部社团</h2>

      <input
        type="text"
        className="search-input"
        placeholder="搜索社团名称..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: '12px' }}
      />

      {/* Tag filters */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '20px' }}>
        <button
          className={`option-btn ${!filterTag ? 'selected' : ''}`}
          onClick={() => setFilterTag(null)}
          style={{
            padding: '6px 14px', fontSize: '12px',
            borderColor: !filterTag ? 'var(--accent-primary)' : undefined,
            background: !filterTag ? 'var(--accent-bg)' : undefined,
            color: !filterTag ? 'var(--accent-light)' : undefined,
          }}
        >
          全部
        </button>
        {INTEREST_TAGS.map((t) => (
          <button
            key={t.id}
            className={`option-btn ${filterTag === t.id ? 'selected' : ''}`}
            onClick={() => setFilterTag(t.id === filterTag ? null : t.id)}
            style={{
              padding: '6px 14px', fontSize: '12px',
              borderColor: filterTag === t.id ? t.color : undefined,
              background: filterTag === t.id ? `${t.color}15` : undefined,
              color: filterTag === t.id ? t.color : undefined,
            }}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* Results count */}
      <div className="text-muted" style={{ marginBottom: '12px', fontSize: '12px' }}>
        共 {filtered.length} 个社团
      </div>

      {/* Club list / grid */}
      <div className="club-grid">
        {filtered.map((r) => (
          <div key={r.club.id} className="club-list-item" onClick={() => onViewClub(r.club)}>
            {profile && <MatchRing score={r.score} size={48} />}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 600, color: 'var(--text-heading)', fontSize: '14px', marginBottom: '4px' }}>
                {r.club.name}
              </div>
              <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', alignItems: 'center' }}>
                {r.club.tags.map((t) => {
                  const tag = INTEREST_TAGS.find((it) => it.id === t);
                  return <span key={t} style={{ fontSize: '11px', color: tag?.color, opacity: 0.7 }}>{tag?.icon}</span>;
                })}
                <span className="text-muted" style={{ fontSize: '11px', marginLeft: '4px' }}>
                  {r.club.size}人 · ⭐{r.club.rating}
                </span>
              </div>
            </div>
            <FavoriteButton isFavorite={isFavorite(r.club.id)} onToggle={() => toggleFavorite(r.club.id)} />
            <span style={{ color: 'var(--text-disabled)', fontSize: '16px' }}>›</span>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px 0' }}>
          <div style={{ fontSize: '48px', marginBottom: '12px' }}>🔍</div>
          <p className="text-tertiary">没有找到匹配的社团，试试其他关键词</p>
        </div>
      )}
    </div>
  );
}
