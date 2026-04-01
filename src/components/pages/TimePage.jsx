import { TIME_OPTIONS } from '../../data/formData';

export function TimePage({ selected, onToggle, onNext, onBack }) {
  return (
    <div className="page-container">
      <h2 className="heading-serif heading-md" style={{ marginBottom: '8px' }}>你什么时候有空？</h2>
      <p className="text-tertiary" style={{ marginBottom: '28px' }}>选择你通常可以参加社团活动的时段</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '32px' }}>
        {TIME_OPTIONS.map((opt) => {
          const active = selected.includes(opt.id);
          return (
            <button
              key={opt.id}
              className={`option-btn option-full ${active ? 'selected' : ''}`}
              onClick={() => onToggle(opt.id)}
              style={{
                borderColor: active ? 'var(--accent-primary)' : undefined,
                background: active ? 'var(--accent-bg-subtle)' : undefined,
                color: active ? 'var(--accent-light)' : undefined,
              }}
            >
              {opt.label}
              <div className={`checkbox-indicator ${active ? 'checked' : ''}`}>
                {active && <span style={{ color: 'var(--tag-check-color)', fontSize: '12px', fontWeight: 700 }}>✓</span>}
              </div>
            </button>
          );
        })}
      </div>
      <div style={{ display: 'flex', gap: '12px' }}>
        <button className="btn btn-secondary" style={{ flex: 1 }} onClick={onBack}>上一步</button>
        <button className="btn btn-primary" style={{ flex: 2 }} disabled={selected.length === 0} onClick={onNext}>下一步</button>
      </div>
    </div>
  );
}
