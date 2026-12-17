import React, { useState } from 'react';
import { Eye, EyeOff, ChevronLeft, Play } from 'lucide-react';
import type { CategoryId, Language } from '../data/i18n';
import { TRANSLATIONS, toLocalDigits } from '../data/i18n';
import { JokerCardFrontSvg, SpyEmblemSvg, CitizenEmblemSvg } from './JokerCardSvg';
import { playCardFlipSound, playSpyRevealChime, unlockAudioContext } from '../utils/audio';

interface DealingScreenProps {
  lang: Language;
  playersCount: number;
  spyPlayerNumbers: number[];
  secretWord: string;
  secretCategory: CategoryId;
  showCategoryToSpy: boolean;
  soundEnabled: boolean;
  onFinishDealing: () => void;
}

export const DealingScreen: React.FC<DealingScreenProps> = ({
  lang,
  playersCount,
  spyPlayerNumbers,
  secretWord,
  secretCategory,
  showCategoryToSpy,
  soundEnabled,
  onFinishDealing,
}) => {
  const t = TRANSLATIONS[lang];
  const [currentPlayer, setCurrentPlayer] = useState<number>(1);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [hasViewedCurrent, setHasViewedCurrent] = useState<boolean>(false);

  const isSpy = spyPlayerNumbers.includes(currentPlayer);
  const isLastPlayer = currentPlayer === playersCount;
  const categoryName = t.categories[secretCategory].name;

  const handleCardTap = () => {
    unlockAudioContext();
    if (isFlipped) return;
    setIsFlipped(true);
    setHasViewedCurrent(true);
    playCardFlipSound(soundEnabled);
    setTimeout(() => {
      playSpyRevealChime(soundEnabled, isSpy);
    }, 180);
  };

  const handleHideCard = () => {
    playCardFlipSound(soundEnabled);
    setIsFlipped(false);
  };

  const handleNextPlayer = () => {
    if (isFlipped || !hasViewedCurrent) return;
    if (isLastPlayer) {
      onFinishDealing();
      return;
    }
    setCurrentPlayer((p) => p + 1);
    setHasViewedCurrent(false);
    setIsFlipped(false);
  };

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center px-4 pb-8 pt-4 sm:py-8">
      {/* Player Turn Header */}
      <div className="w-full text-center">
        <div className="text-xs sm:text-sm font-medium text-zinc-400 tabular-nums">
          {t.dealingScreen.playerProgress} {toLocalDigits(currentPlayer, lang)} / {toLocalDigits(playersCount, lang)}
        </div>
        <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold text-zinc-50 tabular-nums">
          {t.timerScreen.playerPrefix} {toLocalDigits(currentPlayer, lang)}
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-zinc-400 max-w-md mx-auto">
          {hasViewedCurrent && !isFlipped
            ? t.dealingScreen.cardHiddenPrompt
            : t.dealingScreen.passPhoneNotice}
        </p>

        {/* Progress dots bar (functional turn step indicator) */}
        <div className="mt-4 flex items-center justify-center gap-1.5">
          {Array.from({ length: playersCount }, (_, idx) => {
            const num = idx + 1;
            const completed = num < currentPlayer || (num === currentPlayer && hasViewedCurrent && !isFlipped);
            const active = num === currentPlayer;
            return (
              <span
                key={num}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  active
                    ? 'w-7 bg-amber-400'
                    : completed
                      ? 'w-3 bg-amber-400/45'
                      : 'w-2.5 bg-white/15'
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* 3D Flip Card Stage */}
      <div className="mt-6 w-full max-w-[300px] sm:max-w-[320px] perspective-1200">
        <div
          onClick={!hasViewedCurrent ? handleCardTap : undefined}
          role={!hasViewedCurrent ? 'button' : undefined}
          tabIndex={!hasViewedCurrent ? 0 : undefined}
          onKeyDown={(e) => {
            if (!hasViewedCurrent && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              handleCardTap();
            }
          }}
          aria-label={t.dealingScreen.tapToFlip}
          className={`relative aspect-[260/360] w-full preserve-3d transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            !hasViewedCurrent ? 'cursor-pointer' : ''
          } ${isFlipped ? 'rotate-y-180' : ''}`}
        >
          {/* Card Front: Joker / Mysterious Mask */}
          <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-between rounded-3xl border border-amber-400/30 bg-gradient-to-b from-[#151824] via-[#10121C] to-[#0B0D14] p-3 shadow-[0_24px_50px_rgba(0,0,0,0.65)]">
            <JokerCardFrontSvg className="h-full w-full" />
            {!hasViewedCurrent && (
              <div className="absolute bottom-5 inset-x-4 flex items-center justify-center gap-2 rounded-xl border border-amber-400/30 bg-[#090B10]/90 px-3 py-2.5 text-xs sm:text-sm font-semibold text-amber-300 backdrop-blur-sm">
                <Eye className="h-4 w-4 shrink-0" />
                <span>{t.dealingScreen.tapToFlip}</span>
              </div>
            )}
          </div>

          {/* Card Back: Role & Secret Word */}
          <div
            className={`backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-between rounded-3xl border p-6 text-center shadow-[0_24px_50px_rgba(0,0,0,0.75)] ${
              isSpy
                ? 'border-rose-500/50 bg-gradient-to-b from-[#230E16] via-[#160B11] to-[#0D090D]'
                : 'border-amber-400/45 bg-gradient-to-b from-[#191B28] via-[#121520] to-[#0B0D14]'
            }`}
          >
            {/* Top label */}
            <div className="text-xs font-medium text-zinc-400 tabular-nums">
              {t.timerScreen.playerPrefix} {toLocalDigits(currentPlayer, lang)}
            </div>

            {/* Center Role Content */}
            {isSpy ? (
              <div className="flex flex-col items-center">
                <SpyEmblemSvg className="h-24 w-24 mb-3" />
                <h2 className="text-2xl font-extrabold text-rose-400">
                  {t.dealingScreen.youAreSpy}
                </h2>
                {showCategoryToSpy && (
                  <div className="mt-4 w-full rounded-xl border border-rose-400/25 bg-rose-950/35 px-4 py-2.5">
                    <div className="text-[11px] text-rose-200/70">
                      {t.dealingScreen.categoryLabel}
                    </div>
                    <div className="mt-0.5 text-base font-bold text-rose-100">
                      {categoryName}
                    </div>
                  </div>
                )}
                <p className="mt-4 text-xs sm:text-sm leading-relaxed text-zinc-300">
                  {showCategoryToSpy
                    ? t.dealingScreen.spyDescWithCategory
                    : t.dealingScreen.spyDescNoCategory}
                </p>
              </div>
            ) : (
              <div className="flex w-full flex-col items-center">
                <CitizenEmblemSvg className="h-20 w-20 mb-3" />
                <div className="text-xs font-medium text-amber-300/85">
                  {t.dealingScreen.secretWordLabel}
                </div>
                <div className="mt-2 w-full rounded-2xl border border-amber-400/30 bg-[#090B10]/70 px-4 py-4">
                  <div className="text-2xl sm:text-3xl font-extrabold text-zinc-50 leading-snug break-words">
                    {secretWord}
                  </div>
                </div>
                <div className="mt-3 text-xs text-zinc-400">
                  {t.dealingScreen.categoryLabel}:{' '}
                  <span className="font-semibold text-amber-200">{categoryName}</span>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-zinc-400">
                  {t.dealingScreen.citizenHint}
                </p>
              </div>
            )}

            <div className="h-1 w-12 rounded-full bg-white/10" />
          </div>
        </div>
      </div>

      {/* Anti-Peek Action Controls */}
      <div className="mt-6 flex w-full max-w-[320px] flex-col gap-3">
        {isFlipped ? (
          <button
            type="button"
            onClick={handleHideCard}
            className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-zinc-100 px-6 py-3 text-base font-bold text-zinc-950 transition-all hover:bg-white active:scale-[0.98]"
          >
            <EyeOff className="h-5 w-5" />
            <span>{t.dealingScreen.seenAndHide}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={handleNextPlayer}
            disabled={!hasViewedCurrent}
            className={`flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-bold transition-all active:scale-[0.98] ${
              hasViewedCurrent
                ? isLastPlayer
                  ? 'bg-emerald-400 text-zinc-950 hover:bg-emerald-300 shadow-lg shadow-emerald-500/15'
                  : 'bg-amber-400 text-zinc-950 hover:bg-amber-300 shadow-lg shadow-amber-500/15'
                : 'border border-white/10 bg-[#12151F] text-zinc-500 cursor-not-allowed'
            }`}
          >
            {isLastPlayer ? (
              <>
                <Play className="h-5 w-5 fill-current" />
                <span>{t.dealingScreen.startRound}</span>
              </>
            ) : (
              <>
                <span>{t.dealingScreen.nextPlayer}</span>
                <ChevronLeft className="h-5 w-5" />
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
};
