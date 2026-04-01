// ==================== 匹配算法权重 ====================
export const MATCH_WEIGHTS = {
  INTEREST: 40,
  STYLE: 20,
  GOAL: 20,
  TIME: 20,
};

export const MATCH_STYLE_PARTIAL = 8;
export const MATCH_GOAL_PARTIAL = 8;
export const MATCH_MAX_SCORE = 100;

// ==================== 社团氛围类型 ====================
export const CLUB_STYLES = {
  CASUAL: 'casual',
  STRUCTURED: 'structured',
  COMPETITIVE: 'competitive',
};

// ==================== 社团目标类型 ====================
export const CLUB_GOALS = {
  SOCIAL: 'social',
  SKILL: 'skill',
  EXPLORE: 'explore',
};

// ==================== 时间投入级别 ====================
export const EFFORT_LEVELS = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
};

// ==================== 页面路由 ====================
export const PAGES = {
  WELCOME: 'welcome',
  QUIZ: 'quiz',
  LOADING: 'loading',
  RESULTS: 'results',
  DETAIL: 'detail',
  BROWSE: 'browse',
  FAVORITES: 'favorites',
  RANKING: 'ranking',
};

// ==================== 问卷步骤 ====================
export const QUIZ_STEPS = {
  INTERESTS: 0,
  TIME: 1,
  PERSONALITY_START: 2,
};

// ==================== UI 常量 ====================
export const MAX_INTERESTS = 5;
export const MAX_RESULTS = 8;
export const LOADING_DURATION = 2500;
export const ANIMATION_DELAY = {
  PAGE_SHOW: 100,
  RESULTS_SHOW: 200,
  LOADING_TICK: 300,
};

// ==================== 本地存储 Keys ====================
export const STORAGE_KEYS = {
  INTERESTS: 'club_match_interests',
  TIMES: 'club_match_times',
  PERSONALITY: 'club_match_personality',
  CURRENT_STEP: 'club_match_step',
  CURRENT_PAGE: 'club_match_page',
  CURRENT_Q: 'club_match_currentQ',
  FAVORITES: 'club_match_favorites',
  LIKES: 'club_match_likes',
  COMMENT_LIKES: 'club_match_comment_likes',
  THEME: 'club_match_theme',
};

// ==================== 主题 ====================
export const THEMES = {
  DARK: 'dark',
  LIGHT: 'light',
};
