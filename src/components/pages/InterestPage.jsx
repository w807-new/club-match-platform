import { INTEREST_TAGS } from '../../data/formData';
import { MAX_INTERESTS } from '../../config/constants';

export function InterestPage({ selected, onToggle, onNext }) {
  return (
    <div className="page-container">
      <h2 className="heading-serif heading-md" style={{ marginBottom: '8px' }}>你对什么感兴趣？</h2>
      <p className="text-tertiary" style={{ marginBottom: '28px' }}>
        选择 1-{MAX_INTERESTS} 个你感兴趣的方向（已选 {selected.length}/{MAX_INTERESTS}）
      </p>
      <div className="interest-grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '32px' }}>
        {INTEREST_TAGS.map((tag) => {
          const active = selected.includes(tag.id);
          return (
            <button
              key={tag.id}
              className={`option-btn ${active ? 'selected' : ''}`}
              onClick={() => onToggle(tag.id)}
              style={{
                borderColor: active ? tag.color : undefined,
                background: active ? `${tag.color}18` : undefined,
                color: active ? tag.color : undefined,
              }}
            >
              <span style={{ fontSize: '18px' }}>{tag.icon}</span>
              {tag.label}
            </button>
          );
        })}
      </div>
      <button className="btn btn-primary btn-full" disabled={selected.length === 0} onClick={onNext}>
        下一步
      </button>
    </div>
  );
}
