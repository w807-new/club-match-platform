import { useState, useEffect } from 'react';
import { ANIMATION_DELAY } from '../../config/constants';

const LOADING_TEXTS = [
  '正在分析你的兴趣画像...',
  '正在匹配社团数据库...',
  '正在计算匹配度...',
  '即将生成推荐结果...',
];

export function LoadingPage() {
  const [progress, setProgress] = useState(0);
  const [text, setText] = useState(LOADING_TEXTS[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(p + Math.random() * 18 + 5, 100);
        setText(LOADING_TEXTS[Math.min(Math.floor(next / 25), 3)]);
        return next;
      });
    }, ANIMATION_DELAY.LOADING_TICK);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
      <div style={{ fontSize: '48px', marginBottom: '24px', animation: 'spin 2s linear infinite' }}>🤖</div>
      <div style={{ width: '240px', height: '4px', borderRadius: '2px', background: 'var(--progress-bg)', marginBottom: '16px', overflow: 'hidden' }}>
        <div style={{ width: `${progress}%`, height: '100%', borderRadius: '2px', background: 'linear-gradient(90deg, #6366f1, #8b5cf6, #ec4899)', transition: 'width 0.3s ease-out' }} />
      </div>
      <p className="text-tertiary">{text}</p>
    </div>
  );
}
