import { useState, useEffect } from 'react';
import { ANIMATION_DELAY } from '../../config/constants';
import CLUBS from '../../data/clubs';
import ACTIVITIES, { ACTIVITY_TYPE_MAP } from '../../data/activities';
import { INTEREST_TAGS } from '../../data/formData';

// ---- Popularity Ranking Section ----
function PopularityRanking({ onViewClub, getLikeCount }) {
  const ranked = [...CLUBS]
    .map((c) => ({ ...c, totalLikes: getLikeCount(c.id, c.baseLikes) }))
    .sort((a, b) => b.totalLikes - a.totalLikes)
    .slice(0, 5);

  const medals = ['🥇', '🥈', '🥉', '4', '5'];

  return (
    <div style={{ marginBottom: '48px' }}>
      <h2 className="heading-serif" style={{ fontSize: '20px', marginBottom: '6px', textAlign: 'center' }}>
        🔥 人气社团排行榜
      </h2>
      <p className="text-muted" style={{ textAlign: 'center', marginBottom: '20px', fontSize: '13px' }}>
        根据点赞数实时排名
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {ranked.map((club, i) => {
          const tagInfo = INTEREST_TAGS.find((t) => t.id === club.tags[0]);
          const isTop3 = i < 3;
          return (
            <div
              key={club.id}
              onClick={() => onViewClub(club)}
              className="club-list-item"
              style={{
                background: isTop3 ? 'var(--accent-bg)' : undefined,
                borderColor: isTop3 ? 'rgba(99,102,241,0.15)' : undefined,
              }}
            >
              {/* Rank */}
              <div style={{
                width: '32px', height: '32px', borderRadius: '10px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: isTop3 ? '20px' : '14px',
                fontWeight: 700, color: isTop3 ? undefined : 'var(--text-muted)',
                background: isTop3 ? 'transparent' : 'var(--bg-card)',
                fontFamily: "'DM Mono', monospace",
              }}>
                {medals[i]}
              </div>

              {/* Club info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, color: 'var(--text-heading)', fontSize: '14px', marginBottom: '2px' }}>
                  {club.name}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '11px', color: tagInfo?.color }}>{tagInfo?.icon} {tagInfo?.label}</span>
                  <span className="text-muted" style={{ fontSize: '11px' }}>·</span>
                  <span className="text-muted" style={{ fontSize: '11px' }}>{club.size}人</span>
                  <span className="text-muted" style={{ fontSize: '11px' }}>·</span>
                  <span className="text-muted" style={{ fontSize: '11px' }}>⭐{club.rating}</span>
                </div>
              </div>

              {/* Like count */}
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div className="text-mono" style={{ fontWeight: 700, color: isTop3 ? 'var(--accent-light)' : 'var(--text-secondary)', fontSize: '16px' }}>
                  {club.totalLikes}
                </div>
                <div className="text-muted" style={{ fontSize: '10px' }}>点赞</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---- Activity Showcase Section ----
function ActivityShowcase({ onViewClub }) {
  const hotActivities = ACTIVITIES.filter((a) => a.hot);
  const [activeTab, setActiveTab] = useState('hot');
  const displayed = activeTab === 'hot' ? hotActivities : ACTIVITIES;

  return (
    <div style={{ marginBottom: '48px' }}>
      <h2 className="heading-serif" style={{ fontSize: '20px', marginBottom: '6px', textAlign: 'center' }}>
        📅 近期活动展示
      </h2>
      <p className="text-muted" style={{ textAlign: 'center', marginBottom: '16px', fontSize: '13px' }}>
        精彩活动不容错过
      </p>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginBottom: '20px' }}>
        {[
          { key: 'hot', label: '🔥 热门活动' },
          { key: 'all', label: '📋 全部活动' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`option-btn ${activeTab === tab.key ? 'selected' : ''}`}
            style={{
              padding: '8px 18px', fontSize: '13px',
              borderColor: activeTab === tab.key ? 'var(--accent-primary)' : undefined,
              background: activeTab === tab.key ? 'var(--accent-bg)' : undefined,
              color: activeTab === tab.key ? 'var(--accent-light)' : undefined,
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Activity cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {displayed.map((activity) => {
          const typeInfo = ACTIVITY_TYPE_MAP[activity.type];
          const club = CLUBS.find((c) => c.id === activity.clubId);
          return (
            <div
              key={activity.id}
              onClick={() => club && onViewClub(club)}
              style={{
                padding: '16px 18px', borderRadius: '16px',
                border: '1px solid var(--border-subtle)',
                background: 'var(--bg-card)', cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--bg-card-hover)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--bg-card)'; }}
            >
              {/* Top row: type badge + club name */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <span style={{
                  padding: '3px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: 600,
                  background: `${typeInfo.color}18`, color: typeInfo.color,
                  fontFamily: "'Noto Sans SC', sans-serif",
                }}>
                  {typeInfo.icon} {typeInfo.label}
                </span>
                <span className="text-muted" style={{ fontSize: '12px' }}>{activity.clubName}</span>
                {activity.hot && (
                  <span style={{ marginLeft: 'auto', fontSize: '11px', color: '#ef4444', fontWeight: 600 }}>HOT</span>
                )}
              </div>

              {/* Title */}
              <h3 style={{ fontWeight: 600, color: 'var(--text-heading)', fontSize: '15px', marginBottom: '8px', lineHeight: 1.4 }}>
                {activity.title}
              </h3>

              {/* Details row */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', fontSize: '12px' }}>
                <span className="text-tertiary">🗓 {activity.date}</span>
                <span className="text-tertiary">📍 {activity.location}</span>
                <span className="text-tertiary">👥 {activity.participants}人报名</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---- Main WelcomePage ----
export function WelcomePage({ onStart, hasDraft, onViewClub, getLikeCount }) {
  const [show, setShow] = useState(false);
  useEffect(() => { setTimeout(() => setShow(true), ANIMATION_DELAY.PAGE_SHOW); }, []);

  // Fallback for getLikeCount if not provided
  const safeLikeCount = getLikeCount || ((id, base) => base);

  return (
    <div style={{
      opacity: show ? 1 : 0, transform: show ? 'translateY(0)' : 'translateY(30px)',
      transition: 'all 0.8s cubic-bezier(0.4,0,0.2,1)',
    }}>
      {/* ===== Hero Section ===== */}
      <div style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', padding: '40px 24px', textAlign: 'center',
      }}>
        <div style={{ fontSize: '64px', marginBottom: '16px', animation: 'bounce 2s ease-in-out infinite' }}>🧭</div>
        <h1
          className="heading-serif heading-lg"
          style={{
            background: 'var(--gradient-heading)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            marginBottom: '12px', lineHeight: 1.3,
          }}
        >
          社团招新智能匹配
        </h1>
        <p className="text-tertiary" style={{ maxWidth: '360px', lineHeight: 1.7, marginBottom: '40px' }}>
          回答几个简单问题，AI 帮你找到最合拍的社团。<br />告别信息差，开启精彩大学生活。
        </p>

        <button className="btn btn-primary" style={{ padding: '16px 48px', fontSize: '16px', borderRadius: '16px' }} onClick={() => onStart(false)}>
          开始匹配 →
        </button>

        {hasDraft && (
          <button
            className="btn btn-secondary"
            onClick={() => onStart(true)}
            style={{ marginTop: '12px', padding: '12px 36px', fontSize: '14px' }}
          >
            继续上次的测试
          </button>
        )}

        <div style={{ marginTop: '48px', display: 'flex', gap: '32px', fontSize: '13px' }} className="text-muted">
          <span>⚡ 3 分钟完成</span>
          <span>🎯 智能推荐</span>
          <span>📋 一键报名</span>
        </div>

        {/* Scroll hint */}
        <div style={{ marginTop: '40px', animation: 'bounce 2s ease-in-out infinite', color: 'var(--text-muted)', fontSize: '12px' }}>
          ↓ 下滑探索更多
        </div>
      </div>

      {/* ===== Below the Fold Content ===== */}
      <div className="page-container" style={{ paddingBottom: '80px' }}>
        {/* Popularity Rankings */}
        {onViewClub && <PopularityRanking onViewClub={onViewClub} getLikeCount={safeLikeCount} />}

        {/* Activity Showcase */}
        {onViewClub && <ActivityShowcase onViewClub={onViewClub} />}
      </div>
    </div>
  );
}
