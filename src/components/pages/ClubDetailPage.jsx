import { useState } from 'react';
import { INTEREST_TAGS, TIME_OPTIONS } from '../../data/formData';
import COMMENTS from '../../data/comments';
import { MatchRing, FavoriteButton } from '../common/index.jsx';

// ---- Sub-components ----
function ClubHeader({ club, matchInfo, isFav, onToggleFav, isLiked, likeCount, onToggleLike }) {
  return (
    <div className="card-elevated" style={{ marginBottom: '16px' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            <h2 className="heading-serif heading-md">{club.name}</h2>
            <FavoriteButton isFavorite={isFav} onToggle={onToggleFav} />
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {club.tags.map((t) => {
              const tag = INTEREST_TAGS.find((it) => it.id === t);
              return (
                <span key={t} className="tag" style={{ background: `${tag?.color}18`, color: tag?.color }}>
                  {tag?.icon} {tag?.label}
                </span>
              );
            })}
          </div>
        </div>
        {matchInfo && <MatchRing score={matchInfo.score} size={64} />}
      </div>
      <p className="text-secondary" style={{ lineHeight: 1.7 }}>{club.desc}</p>

      {/* Like button */}
      <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', gap: '12px', paddingTop: '12px', borderTop: '1px solid var(--border-subtle)' }}>
        <button
          onClick={(e) => { e.stopPropagation(); onToggleLike(); }}
          style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            padding: '8px 16px', borderRadius: '20px', border: 'none',
            background: isLiked ? 'rgba(239,68,68,0.12)' : 'var(--bg-card)',
            color: isLiked ? '#ef4444' : 'var(--text-tertiary)',
            cursor: 'pointer', fontSize: '14px', fontFamily: "'Noto Sans SC', sans-serif",
            transition: 'all 0.25s',
          }}
        >
          <span style={{ fontSize: '16px', transition: 'transform 0.2s', transform: isLiked ? 'scale(1.2)' : 'scale(1)' }}>
            {isLiked ? '👍' : '👍🏻'}
          </span>
          <span className="text-mono" style={{ fontWeight: 600, fontSize: '13px' }}>{likeCount}</span>
        </button>
        <span className="text-muted" style={{ fontSize: '12px' }}>
          {isLiked ? '已点赞，感谢支持！' : '觉得不错就点个赞吧'}
        </span>
      </div>
    </div>
  );
}

function ClubStats({ club }) {
  const stats = [
    { label: '社团规模', value: `${club.size}人`, icon: '👥' },
    { label: '活跃成员', value: `${club.members_active}人`, icon: '🔥' },
    { label: '好评率', value: `${club.rating}`, icon: '⭐' },
  ];
  return (
    <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', marginBottom: '16px' }}>
      {stats.map((s) => (
        <div key={s.label} className="stat-card">
          <div style={{ fontSize: '20px', marginBottom: '6px' }}>{s.icon}</div>
          <div className="stat-value">{s.value}</div>
          <div className="stat-label">{s.label}</div>
        </div>
      ))}
    </div>
  );
}

function ClubHighlights({ highlights }) {
  return (
    <div className="card" style={{ marginBottom: '16px' }}>
      <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--accent-light)', marginBottom: '12px' }}>✨ 社团亮点</h3>
      {highlights.map((h, i) => (
        <div key={i} style={{
          display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 0',
          color: 'var(--text-secondary)', fontSize: '14px',
          borderBottom: i < highlights.length - 1 ? '1px solid var(--border-subtle)' : 'none',
        }}>
          <span style={{ color: 'var(--success)', fontSize: '14px' }}>✓</span>{h}
        </div>
      ))}
    </div>
  );
}

function ClubTime({ time }) {
  return (
    <div className="card" style={{ marginBottom: '16px' }}>
      <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--accent-light)', marginBottom: '12px' }}>🕐 活动时间</h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {time.map((t) => {
          const opt = TIME_OPTIONS.find((o) => o.id === t);
          return <span key={t} className="tag" style={{ background: 'var(--accent-bg-subtle)', color: 'var(--accent-light)', padding: '6px 14px' }}>{opt?.label}</span>;
        })}
      </div>
    </div>
  );
}

function MatchReasons({ reasons }) {
  if (!reasons || reasons.length === 0) return null;
  return (
    <div className="card" style={{ marginBottom: '16px', background: 'var(--success-bg)', borderColor: 'rgba(16,185,129,0.15)' }}>
      <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--success-light)', marginBottom: '12px' }}>🎯 为什么推荐给你</h3>
      {reasons.map((r, i) => (
        <div key={i} style={{ color: 'var(--text-secondary)', fontSize: '13px', padding: '4px 0' }}>• {r}</div>
      ))}
    </div>
  );
}

// ---- Comments Section ----
function CommentsSection({ clubId, isCommentLiked, toggleCommentLike }) {
  const comments = COMMENTS[clubId] || [];
  const [showAll, setShowAll] = useState(false);
  const displayed = showAll ? comments : comments.slice(0, 2);

  if (comments.length === 0) {
    return (
      <div className="card" style={{ marginBottom: '16px', textAlign: 'center', padding: '32px 20px' }}>
        <div style={{ fontSize: '32px', marginBottom: '8px' }}>💬</div>
        <p className="text-tertiary">暂无评论，加入后来分享你的体验吧！</p>
      </div>
    );
  }

  return (
    <div className="card" style={{ marginBottom: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--accent-light)' }}>
          💬 社员评价（{comments.length}）
        </h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          {[1, 2, 3, 4, 5].map((s) => (
            <span key={s} style={{ fontSize: '12px' }}>
              {s <= Math.round(comments.reduce((a, c) => a + c.rating, 0) / comments.length) ? '⭐' : '☆'}
            </span>
          ))}
        </div>
      </div>

      {displayed.map((comment, idx) => {
        const liked = isCommentLiked(comment.id);
        return (
          <div
            key={comment.id}
            style={{
              padding: '14px 0',
              borderBottom: idx < displayed.length - 1 ? '1px solid var(--border-subtle)' : 'none',
            }}
          >
            {/* User info row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
              <div style={{
                width: '32px', height: '32px', borderRadius: '50%',
                background: 'var(--accent-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '16px',
              }}>
                {comment.avatar}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: '13px', color: 'var(--text-primary)' }}>{comment.user}</div>
                <div className="text-muted" style={{ fontSize: '11px' }}>{comment.major}</div>
              </div>
              <div className="text-muted" style={{ fontSize: '11px' }}>{comment.date}</div>
            </div>

            {/* Comment content */}
            <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.7, margin: '0 0 8px 42px' }}>
              {comment.content}
            </p>

            {/* Like button */}
            <div style={{ marginLeft: '42px' }}>
              <button
                onClick={() => toggleCommentLike(comment.id)}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '4px',
                  padding: '4px 10px', borderRadius: '12px', border: 'none',
                  background: liked ? 'rgba(239,68,68,0.1)' : 'transparent',
                  color: liked ? '#ef4444' : 'var(--text-muted)',
                  cursor: 'pointer', fontSize: '12px', fontFamily: "'Noto Sans SC', sans-serif",
                  transition: 'all 0.2s',
                }}
              >
                {liked ? '❤️' : '🤍'} {comment.likes + (liked ? 1 : 0)}
              </button>
            </div>
          </div>
        );
      })}

      {comments.length > 2 && (
        <button
          onClick={() => setShowAll(!showAll)}
          style={{
            width: '100%', marginTop: '12px', padding: '10px',
            borderRadius: '10px', border: '1px solid var(--border-subtle)',
            background: 'transparent', color: 'var(--text-tertiary)',
            fontSize: '13px', cursor: 'pointer', fontFamily: "'Noto Sans SC', sans-serif",
          }}
        >
          {showAll ? '收起评论' : `查看全部 ${comments.length} 条评论`}
        </button>
      )}
    </div>
  );
}

// ---- Main Component ----
export function ClubDetailPage({ club, matchInfo, onBack, isFavorite, toggleFavorite, isLiked, getLikeCount, toggleLike, isCommentLiked, toggleCommentLike }) {
  const [applied, setApplied] = useState(false);

  return (
    <div className="page-container" style={{ paddingBottom: '60px' }}>
      <button className="btn-ghost" onClick={onBack} style={{ marginBottom: '20px' }}>← 返回</button>

      <ClubHeader
        club={club} matchInfo={matchInfo}
        isFav={isFavorite(club.id)} onToggleFav={() => toggleFavorite(club.id)}
        isLiked={isLiked(club.id)} likeCount={getLikeCount(club.id, club.baseLikes)}
        onToggleLike={() => toggleLike(club.id)}
      />
      <ClubStats club={club} />
      <ClubHighlights highlights={club.highlights} />
      <ClubTime time={club.time} />
      {matchInfo && <MatchReasons reasons={matchInfo.reasons} />}

      {/* Comments Section */}
      <CommentsSection clubId={club.id} isCommentLiked={isCommentLiked} toggleCommentLike={toggleCommentLike} />

      <button
        className={`btn btn-full ${applied ? '' : 'btn-primary'}`}
        onClick={() => setApplied(true)}
        disabled={applied}
        style={{
          padding: '16px', fontSize: '16px',
          ...(applied ? { background: 'var(--success-bg)', color: 'var(--success-light)', border: 'none', cursor: 'default' } : {}),
        }}
      >
        {applied ? '✓ 已提交报名申请' : '一键报名'}
      </button>
      {applied && (
        <p className="text-muted" style={{ textAlign: 'center', marginTop: '8px', fontSize: '12px' }}>
          社团负责人会在 48 小时内联系你
        </p>
      )}
    </div>
  );
}
