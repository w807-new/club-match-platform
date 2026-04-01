import { CLUB_STYLES, CLUB_GOALS, EFFORT_LEVELS } from '../config/constants';

export const INTEREST_TAGS = [
  { id: 'tech', label: '科技创新', icon: '💻', color: '#3B82F6' },
  { id: 'art', label: '艺术设计', icon: '🎨', color: '#EC4899' },
  { id: 'sports', label: '体育运动', icon: '⚽', color: '#10B981' },
  { id: 'music', label: '音乐舞蹈', icon: '🎵', color: '#8B5CF6' },
  { id: 'debate', label: '辩论演讲', icon: '🎤', color: '#F59E0B' },
  { id: 'volunteer', label: '志愿公益', icon: '❤️', color: '#EF4444' },
  { id: 'media', label: '新媒体', icon: '📱', color: '#06B6D4' },
  { id: 'reading', label: '阅读写作', icon: '📚', color: '#84CC16' },
  { id: 'film', label: '摄影影视', icon: '🎬', color: '#F97316' },
  { id: 'game', label: '电竞桌游', icon: '🎮', color: '#6366F1' },
  { id: 'biz', label: '商业创业', icon: '💼', color: '#14B8A6' },
  { id: 'culture', label: '传统文化', icon: '🏮', color: '#DC2626' },
];

export const TIME_OPTIONS = [
  { id: 'weekday_morning', label: '工作日上午' },
  { id: 'weekday_afternoon', label: '工作日下午' },
  { id: 'weekday_evening', label: '工作日晚上' },
  { id: 'weekend_morning', label: '周末上午' },
  { id: 'weekend_afternoon', label: '周末下午' },
];

export const PERSONALITY_QUESTIONS = [
  {
    q: '你更喜欢哪种社团氛围？',
    options: [
      { label: '轻松自由，来去随意', value: CLUB_STYLES.CASUAL },
      { label: '目标明确，定期活动', value: CLUB_STYLES.STRUCTURED },
      { label: '竞赛驱动，追求卓越', value: CLUB_STYLES.COMPETITIVE },
    ],
  },
  {
    q: '你希望从社团获得什么？',
    options: [
      { label: '结交朋友，拓展社交', value: CLUB_GOALS.SOCIAL },
      { label: '提升技能，丰富履历', value: CLUB_GOALS.SKILL },
      { label: '探索兴趣，放松解压', value: CLUB_GOALS.EXPLORE },
    ],
  },
  {
    q: '你的时间投入意愿？',
    options: [
      { label: '每周 1-2 小时，佛系参与', value: EFFORT_LEVELS.LOW },
      { label: '每周 3-5 小时，稳定投入', value: EFFORT_LEVELS.MEDIUM },
      { label: '每周 5 小时以上，全力以赴', value: EFFORT_LEVELS.HIGH },
    ],
  },
];
