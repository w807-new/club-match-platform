import { PERSONALITY_QUESTIONS } from '../../data/formData';

export function PersonalityPage({ answers, onAnswer, onNext, onBack, currentQ }) {
  const q = PERSONALITY_QUESTIONS[currentQ];
  const answered = answers[currentQ] !== undefined;
  const isLast = currentQ === PERSONALITY_QUESTIONS.length - 1;

  return (
    <div className="page-container">
      <div className="text-muted text-mono" style={{ marginBottom: '20px' }}>
        问题 {currentQ + 1} / {PERSONALITY_QUESTIONS.length}
      </div>
      <h2 className="heading-serif heading-sm" style={{ marginBottom: '28px', lineHeight: 1.4 }}>{q.q}</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
        {q.options.map((opt) => {
          const active = answers[currentQ] === opt.value;
          return (
            <button
              key={opt.value}
              className={`option-btn option-personality ${active ? 'selected' : ''}`}
              onClick={() => onAnswer(currentQ, opt.value)}
              style={{
                borderColor: active ? 'var(--accent-secondary)' : undefined,
                background: active ? 'rgba(139,92,246,0.12)' : undefined,
                color: active ? '#c4b5fd' : undefined,
              }}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
      <div style={{ display: 'flex', gap: '12px' }}>
        <button className="btn btn-secondary" style={{ flex: 1 }} onClick={onBack}>上一步</button>
        <button className="btn btn-primary" style={{ flex: 2 }} disabled={!answered} onClick={onNext}>
          {isLast ? '查看匹配结果 🎉' : '下一题'}
        </button>
      </div>
    </div>
  );
}
