import { MATCH_WEIGHTS, MATCH_STYLE_PARTIAL, MATCH_GOAL_PARTIAL, MATCH_MAX_SCORE } from '../config/constants';
import { INTEREST_TAGS } from '../data/formData';

export function calculateMatch(profile, club) {
  let score = 0;
  const reasons = [];

  // Interest match
  const interestOverlap = club.tags.filter((t) => profile.interests.includes(t));
  if (interestOverlap.length > 0) {
    score += (interestOverlap.length / club.tags.length) * MATCH_WEIGHTS.INTEREST;
    const tagLabels = interestOverlap.map((t) => INTEREST_TAGS.find((it) => it.id === t)?.label);
    reasons.push(`兴趣匹配：${tagLabels.join('、')}`);
  }

  // Style match
  if (profile.personality[0] === club.style) {
    score += MATCH_WEIGHTS.STYLE;
    reasons.push('社团氛围与你的偏好一致');
  } else {
    score += MATCH_STYLE_PARTIAL;
  }

  // Goal match
  if (profile.personality[1] === club.goal) {
    score += MATCH_WEIGHTS.GOAL;
    reasons.push('社团目标与你的期望契合');
  } else {
    score += MATCH_GOAL_PARTIAL;
  }

  // Time match
  const timeOverlap = club.time.filter((t) => profile.times.includes(t));
  if (timeOverlap.length > 0) {
    score += (timeOverlap.length / club.time.length) * MATCH_WEIGHTS.TIME;
    reasons.push('活动时间与你的空闲时段吻合');
  }

  return { score: Math.round(Math.min(score, MATCH_MAX_SCORE)), reasons };
}
