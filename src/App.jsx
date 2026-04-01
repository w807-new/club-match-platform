import { useState, useRef, useCallback, useEffect } from 'react';
import { PAGES, QUIZ_STEPS, MAX_INTERESTS, MAX_RESULTS, LOADING_DURATION } from './config/constants';
import { applyTheme } from './config/theme';
import { PERSONALITY_QUESTIONS } from './data/formData';
import CLUBS from './data/clubs';
import { calculateMatch } from './utils/matching';
import { useFavorites, useTheme, useDraftState, useLikes, useCommentLikes } from './hooks/useAppState';

import { AnimatedBg, ProgressBar } from './components/common/index.jsx';
import { NavBar } from './components/layout/NavBar.jsx';
import { WelcomePage } from './components/pages/WelcomePage.jsx';
import { InterestPage } from './components/pages/InterestPage.jsx';
import { TimePage } from './components/pages/TimePage.jsx';
import { PersonalityPage } from './components/pages/PersonalityPage.jsx';
import { LoadingPage } from './components/pages/LoadingPage.jsx';
import { ResultsPage } from './components/pages/ResultsPage.jsx';
import { ClubDetailPage } from './components/pages/ClubDetailPage.jsx';
import { BrowsePage } from './components/pages/BrowsePage.jsx';
import { FavoritesPage } from './components/pages/FavoritesPage.jsx';

import './styles.css';

export default function ClubMatchPlatform() {
  // ---- Hooks ----
  const { theme, toggleTheme, isDark } = useTheme();
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const { toggleLike, isLiked, getLikeCount } = useLikes();
  const { toggleCommentLike, isCommentLiked } = useCommentLikes();
  const draft = useDraftState();

  const {
    interests, setInterests,
    times, setTimes,
    personality, setPersonality,
    step, setStep,
    currentPage, setCurrentPage,
    currentQ, setCurrentQ,
    resetDraft,
  } = draft;

  // ---- Local state (not persisted) ----
  const [results, setResults] = useState([]);
  const [selectedClub, setSelectedClub] = useState(null);
  const [prevPage, setPrevPage] = useState(null);
  const contentRef = useRef(null);
  const currentPageRef = useRef(currentPage);

  // Keep ref in sync
  useEffect(() => { currentPageRef.current = currentPage; }, [currentPage]);

  // Apply theme on mount
  useEffect(() => { applyTheme(theme); }, []);

  // ---- Navigation helpers ----
  const scrollTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const navigateTo = useCallback((page) => {
    setPrevPage(currentPageRef.current);
    setCurrentPage(page);
    scrollTop();
  }, [setCurrentPage, scrollTop]);

  // ---- Profile ----
  const profile = { interests, times, personality };
  const hasDraft = interests.length > 0 || times.length > 0 || personality.length > 0;

  // ---- Handlers ----
  const toggleInterest = useCallback((id) => {
    setInterests((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= MAX_INTERESTS) return prev;
      return [...prev, id];
    });
  }, [setInterests]);

  const toggleTime = useCallback((id) => {
    setTimes((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  }, [setTimes]);

  const setAnswer = useCallback((qIdx, value) => {
    setPersonality((prev) => {
      const next = [...prev];
      next[qIdx] = value;
      return next;
    });
  }, [setPersonality]);

  const doMatch = useCallback(() => {
    navigateTo(PAGES.LOADING);
    setTimeout(() => {
      const scored = CLUBS
        .map((club) => {
          const { score, reasons } = calculateMatch(profile, club);
          return { club, score, reasons };
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, MAX_RESULTS);
      setResults(scored);
      navigateTo(PAGES.RESULTS);
    }, LOADING_DURATION);
  }, [profile, navigateTo]);

  const handleStart = useCallback((continueDraft) => {
    if (!continueDraft) {
      resetDraft();
    }
    setStep(continueDraft ? step : QUIZ_STEPS.INTERESTS);
    setCurrentPage(PAGES.QUIZ);
    scrollTop();
  }, [resetDraft, setStep, setCurrentPage, scrollTop, step]);

  const handleReset = useCallback(() => {
    resetDraft();
    setResults([]);
    setSelectedClub(null);
    scrollTop();
  }, [resetDraft, scrollTop]);

  const viewClub = useCallback((club) => {
    // Accept both raw club objects and club objects with extra fields
    const cleanClub = CLUBS.find((c) => c.id === club.id) || club;
    setSelectedClub(cleanClub);
    navigateTo(PAGES.DETAIL);
  }, [navigateTo]);

  // ---- Total quiz steps ----
  const totalSteps = QUIZ_STEPS.PERSONALITY_START + PERSONALITY_QUESTIONS.length;

  // ---- Show nav ----
  const showNav = currentPage !== PAGES.WELCOME && currentPage !== PAGES.LOADING;

  // ---- Render content ----
  const renderContent = () => {
    switch (currentPage) {
      case PAGES.WELCOME:
        return (
          <WelcomePage
            onStart={handleStart}
            hasDraft={hasDraft}
            onViewClub={viewClub}
            getLikeCount={getLikeCount}
          />
        );

      case PAGES.QUIZ:
        return (
          <div className="page-with-nav" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingBottom: '40px' }}>
            <ProgressBar step={step} total={totalSteps} />
            {step === QUIZ_STEPS.INTERESTS && (
              <InterestPage
                selected={interests}
                onToggle={toggleInterest}
                onNext={() => { setStep(QUIZ_STEPS.TIME); scrollTop(); }}
              />
            )}
            {step === QUIZ_STEPS.TIME && (
              <TimePage
                selected={times}
                onToggle={toggleTime}
                onNext={() => { setStep(QUIZ_STEPS.PERSONALITY_START); setCurrentQ(0); scrollTop(); }}
                onBack={() => { setStep(QUIZ_STEPS.INTERESTS); scrollTop(); }}
              />
            )}
            {step >= QUIZ_STEPS.PERSONALITY_START && (
              <PersonalityPage
                answers={personality}
                onAnswer={setAnswer}
                currentQ={currentQ}
                onNext={() => {
                  if (currentQ < PERSONALITY_QUESTIONS.length - 1) {
                    setCurrentQ((q) => q + 1);
                    setStep((s) => s + 1);
                    scrollTop();
                  } else {
                    doMatch();
                  }
                }}
                onBack={() => {
                  if (currentQ > 0) {
                    setCurrentQ((q) => q - 1);
                    setStep((s) => s - 1);
                  } else {
                    setStep(QUIZ_STEPS.TIME);
                  }
                  scrollTop();
                }}
              />
            )}
          </div>
        );

      case PAGES.LOADING:
        return <LoadingPage />;

      case PAGES.RESULTS:
        if (results.length === 0) {
          return (
            <WelcomePage
              onStart={handleStart}
              hasDraft={hasDraft}
              onViewClub={viewClub}
              getLikeCount={getLikeCount}
            />
          );
        }
        return (
          <div className="page-with-nav">
            <ResultsPage
              results={results}
              onReset={handleReset}
              onViewClub={viewClub}
              onBrowse={() => navigateTo(PAGES.BROWSE)}
              onFavorites={() => navigateTo(PAGES.FAVORITES)}
              isFavorite={isFavorite}
              toggleFavorite={toggleFavorite}
            />
          </div>
        );

      case PAGES.DETAIL: {
        if (!selectedClub) {
          return (
            <WelcomePage
              onStart={handleStart}
              hasDraft={hasDraft}
              onViewClub={viewClub}
              getLikeCount={getLikeCount}
            />
          );
        }
        const matchInfo = results.find((r) => r.club.id === selectedClub?.id);
        return (
          <div className="page-with-nav">
            <ClubDetailPage
              club={selectedClub}
              matchInfo={matchInfo}
              onBack={() => navigateTo(prevPage || PAGES.RESULTS)}
              isFavorite={isFavorite}
              toggleFavorite={toggleFavorite}
              isLiked={isLiked}
              getLikeCount={getLikeCount}
              toggleLike={toggleLike}
              isCommentLiked={isCommentLiked}
              toggleCommentLike={toggleCommentLike}
            />
          </div>
        );
      }

      case PAGES.BROWSE:
        return (
          <div className="page-with-nav">
            <BrowsePage
              profile={interests.length > 0 ? profile : null}
              onViewClub={viewClub}
              onBack={() => navigateTo(PAGES.RESULTS)}
              isFavorite={isFavorite}
              toggleFavorite={toggleFavorite}
            />
          </div>
        );

      case PAGES.FAVORITES:
        return (
          <div className="page-with-nav">
            <FavoritesPage
              favorites={favorites}
              profile={interests.length > 0 ? profile : null}
              onViewClub={viewClub}
              onBack={() => navigateTo(prevPage || PAGES.RESULTS)}
              isFavorite={isFavorite}
              toggleFavorite={toggleFavorite}
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div style={{ position: 'relative', minHeight: '100vh', overflow: 'hidden' }}>
      <AnimatedBg />
      <div ref={contentRef} style={{ position: 'relative', zIndex: 1, minHeight: '100vh' }}>
        {showNav && (
          <NavBar
            isDark={isDark}
            onToggleTheme={toggleTheme}
            showFavLink={currentPage !== PAGES.QUIZ}
            onFavClick={() => navigateTo(PAGES.FAVORITES)}
            favCount={favorites.length}
          />
        )}
        {renderContent()}
      </div>
    </div>
  );
}
