import { useState, useEffect, useCallback } from 'react';
import { loadJSON, saveJSON, removeKey } from '../utils/storage';
import { STORAGE_KEYS, THEMES } from '../config/constants';
import { applyTheme } from '../config/theme';

// ==================== Persisted State Hook ====================
export function usePersistedState(key, initialValue) {
  const [value, setValue] = useState(() => loadJSON(key, initialValue));

  useEffect(() => {
    saveJSON(key, value);
  }, [key, value]);

  return [value, setValue];
}

// ==================== Favorites Hook ====================
export function useFavorites() {
  const [favorites, setFavorites] = usePersistedState(STORAGE_KEYS.FAVORITES, []);

  const toggleFavorite = useCallback((clubId) => {
    setFavorites((prev) =>
      prev.includes(clubId) ? prev.filter((id) => id !== clubId) : [...prev, clubId]
    );
  }, [setFavorites]);

  const isFavorite = useCallback(
    (clubId) => favorites.includes(clubId),
    [favorites]
  );

  return { favorites, toggleFavorite, isFavorite };
}

// ==================== Likes Hook ====================
export function useLikes() {
  // likes: { [clubId]: number (extra likes from user) }
  // likedClubs: [clubId] (which clubs user has liked)
  const [likeData, setLikeData] = usePersistedState(STORAGE_KEYS.LIKES, { extra: {}, liked: [] });

  const toggleLike = useCallback((clubId) => {
    setLikeData((prev) => {
      const alreadyLiked = prev.liked.includes(clubId);
      return {
        extra: {
          ...prev.extra,
          [clubId]: (prev.extra[clubId] || 0) + (alreadyLiked ? -1 : 1),
        },
        liked: alreadyLiked
          ? prev.liked.filter((id) => id !== clubId)
          : [...prev.liked, clubId],
      };
    });
  }, [setLikeData]);

  const isLiked = useCallback(
    (clubId) => likeData.liked.includes(clubId),
    [likeData.liked]
  );

  const getLikeCount = useCallback(
    (clubId, baseLikes) => baseLikes + (likeData.extra[clubId] || 0),
    [likeData.extra]
  );

  return { toggleLike, isLiked, getLikeCount };
}

// ==================== Comment Likes Hook ====================
export function useCommentLikes() {
  const [likedComments, setLikedComments] = usePersistedState(STORAGE_KEYS.COMMENT_LIKES, []);

  const toggleCommentLike = useCallback((commentId) => {
    setLikedComments((prev) =>
      prev.includes(commentId) ? prev.filter((id) => id !== commentId) : [...prev, commentId]
    );
  }, [setLikedComments]);

  const isCommentLiked = useCallback(
    (commentId) => likedComments.includes(commentId),
    [likedComments]
  );

  return { toggleCommentLike, isCommentLiked };
}

// ==================== Theme Hook ====================
export function useTheme() {
  const [theme, setTheme] = usePersistedState(STORAGE_KEYS.THEME, THEMES.DARK);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK));
  }, [setTheme]);

  return { theme, toggleTheme, isDark: theme === THEMES.DARK };
}

// ==================== Draft Persistence Hook ====================
// Note: currentPage is NOT persisted. Pages like 'results' and 'detail'
// depend on runtime data (results array, selectedClub) that isn't saved.
// Persisting the page would cause blank/frozen screens on refresh.
// Only quiz draft data (interests, times, personality, step, currentQ) is saved.
export function useDraftState() {
  const [interests, setInterests] = usePersistedState(STORAGE_KEYS.INTERESTS, []);
  const [times, setTimes] = usePersistedState(STORAGE_KEYS.TIMES, []);
  const [personality, setPersonality] = usePersistedState(STORAGE_KEYS.PERSONALITY, []);
  const [step, setStep] = usePersistedState(STORAGE_KEYS.CURRENT_STEP, 0);
  const [currentQ, setCurrentQ] = usePersistedState(STORAGE_KEYS.CURRENT_Q, 0);

  // currentPage uses regular useState - always starts at welcome
  const [currentPage, setCurrentPage] = useState('welcome');

  const resetDraft = useCallback(() => {
    setInterests([]);
    setTimes([]);
    setPersonality([]);
    setStep(0);
    setCurrentPage('welcome');
    setCurrentQ(0);
  }, [setInterests, setTimes, setPersonality, setStep, setCurrentQ]);

  return {
    interests, setInterests,
    times, setTimes,
    personality, setPersonality,
    step, setStep,
    currentPage, setCurrentPage,
    currentQ, setCurrentQ,
    resetDraft,
  };
}
