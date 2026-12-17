import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Eye,
  RefreshCw,
  Home,
  MessageCircleQuestion,
  BellRing,
} from 'lucide-react';
import type { CategoryId, Language } from '../data/i18n';
import { TRANSLATIONS, toLocalDigits } from '../data/i18n';
import { playTickSound, playTimeUpAlarm, unlockAudioContext } from '../utils/audio';
import { SpyEmblemSvg } from './JokerCardSvg';

interface TimerRevealScreenProps {
  lang: Language;
  playersCount: number;
  durationMinutes: number;
  firstQuestioner: number;
  spyPlayerNumbers: number[];
  secretWord: string;
  secretCategory: CategoryId;
  exhaustedNotice: boolean;
  soundEnabled: boolean;
  onNextRoundSameSettings: () => void;
  onRestartGame: () => void;
}

export const TimerRevealScreen: React.FC<TimerRevealScreenProps> = ({
  lang,
  durationMinutes,
  firstQuestioner,
  spyPlayerNumbers,
  secretWord,
  secretCategory,
  exhaustedNotice,
  soundEnabled,
  onNextRoundSameSettings,
  onRestartGame,
}) => {
  const t = TRANSLATIONS[lang];
  const totalSeconds = durationMinutes * 60;
  const [secondsLeft, setSecondsLeft] = useState<number>(totalSeconds);
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [isRevealed, setIsRevealed] = useState<boolean>(false);
  const alarmPlayedRef = useRef<boolean>(false);

  // Reset timer cleanly when a new round starts
  useEffect(() => {
    setSecondsLeft(durationMinutes * 60);
    setIsRunning(true);
    setIsRevealed(false);
    alarmPlayedRef.current = false;
  }, [durationMinutes, firstQuestioner, secretWord]);

  useEffect(() => {
    if (!isRunning || isRevealed) return;
    if (secondsLeft <= 0) {
      setIsRunning(false);
      if (!alarmPlayedRef.current) {
        alarmPlayedRef.current = true;
        playTimeUpAlarm(soundEnabled);
      }
      return;
    }

    const timerId = window.setInterval(() => {
      setSecondsLeft((prev) => {
        const next = Math.max(0, prev - 1);
        if (next > 0 && next <= 10) {
          playTickSound(soundEnabled, next <= 3);
        }
        if (next === 0 && !alarmPlayedRef.current) {
          alarmPlayedRef.current = true;
          playTimeUpAlarm(soundEnabled);
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [isRunning, isRevealed, secondsLeft, soundEnabled]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formattedTime = `${toLocalDigits(String(mins).padStart(2, '0'), lang)}:${toLocalDigits(String(secs).padStart(2, '0'), lang)}`;

  const progress = totalSeconds > 0 ? secondsLeft / totalSeconds : 0;
  const radius = 92;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);
  const isTimeUp = secondsLeft === 0;
  const isUrgent = secondsLeft > 0 && secondsLeft <= 30;

  const toggleRunning = () => {
    unlockAudioContext();
    if (isTimeUp) {
      setSecondsLeft(totalSeconds);
      alarmPlayedRef.current = false;
      setIsRunning(true);
      return;
    }
    setIsRunning((prev) => !prev);
  };

  const handleResetTimer = () => {
    unlockAudioContext();
    alarmPlayedRef.current = false;
    setSecondsLeft(totalSeconds);
    setIsRunning(false);
  };

  const handleRevealSpy = () => {
    unlockAudioContext();
    setIsRunning(false);
    setIsRevealed(true);
  };

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-6 sm:py-10">
      {exhaustedNotice && (
        <div className="mb-5 rounded-xl border border-amber-400/25 bg-amber-400/10 px-4 py-3 text-xs sm:text-sm text-amber-200">
          {t.timerScreen.allWordsExhaustedNotice}
        </div>
      )}

      {!isRevealed ? (
        <div className="flex flex-col items-center">
          {/* First Questioner Card */}
          <div className="w-full rounded-2xl border border-amber-400/25 bg-[#12151F] p-4 sm:p-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-amber-300">
                <MessageCircleQuestion className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs text-zinc-400">
                  {t.timerScreen.firstQuestionerTitle}
                </div>
                <div className="mt-0.5 text-base sm:text-lg font-bold text-zinc-100 tabular-nums">
                  {t.timerScreen.playerPrefix} {toLocalDigits(firstQuestioner, lang)}{' '}
                  <span className="font-normal text-zinc-300">{t.timerScreen.firstQuestionerText}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Countdown Ring */}
          <div className="relative mt-8 flex h-56 w-56 items-center justify-center">
            <svg className="h-full w-full -rotate-90" viewBox="0 0 210 210" aria-hidden="true">
              <circle
                cx="105"
                cy="105"
                r={radius}
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="8"
              />
              <circle
                cx="105"
                cy="105"
                r={radius}
                fill="none"
                stroke={isTimeUp ? '#F43F5E' : isUrgent ? '#FB7185' : '#FBBF24'}
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="transition-[stroke-dashoffset,stroke] duration-500 ease-linear"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span
                className={`text-4xl sm:text-5xl font-extrabold tracking-tight tabular-nums ${
                  isTimeUp ? 'text-rose-400' : isUrgent ? 'text-rose-300' : 'text-zinc-50'
                }`}
              >
                {formattedTime}
              </span>
              {isTimeUp && (
                <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-rose-400">
                  <BellRing className="h-4 w-4" />
                  <span>{t.timerScreen.timeUpTitle}</span>
                </div>
              )}
            </div>
          </div>

          {isTimeUp && (
            <p className="mt-4 text-center text-sm font-medium text-rose-300">
              {t.timerScreen.timeUpSubtitle}
            </p>
          )}

          {/* Timer Controls */}
          <div className="mt-7 flex w-full max-w-md items-center gap-3">
            <button
              type="button"
              onClick={toggleRunning}
              className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl border border-white/12 bg-[#161A26] px-5 py-3 text-sm sm:text-base font-semibold text-zinc-100 transition-colors hover:border-amber-400/45 hover:text-amber-200 active:scale-[0.98]"
            >
              {isRunning ? (
                <>
                  <Pause className="h-5 w-5" />
                  <span>{t.timerScreen.pauseTimer}</span>
                </>
              ) : (
                <>
                  <Play className="h-5 w-5 fill-current" />
                  <span>
                    {secondsLeft === totalSeconds
                      ? t.timerScreen.startTimer
                      : isTimeUp
                        ? t.timerScreen.resetTimer
                        : t.timerScreen.resumeTimer}
                  </span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleResetTimer}
              title={t.timerScreen.resetTimer}
              aria-label={t.timerScreen.resetTimer}
              className="flex min-h-[48px] min-w-[48px] items-center justify-center rounded-xl border border-white/12 bg-[#161A26] px-3.5 text-zinc-300 transition-colors hover:border-white/25 hover:text-white active:scale-[0.98]"
            >
              <RotateCcw className="h-5 w-5" />
            </button>
          </div>

          {/* End Game & Reveal Spy */}
          <div className="mt-4 w-full max-w-md">
            <button
              type="button"
              onClick={handleRevealSpy}
              className="flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-rose-600 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-rose-600/20 transition-all hover:bg-rose-500 active:scale-[0.98]"
            >
              <Eye className="h-5 w-5" />
              <span>{t.timerScreen.endAndReveal}</span>
            </button>
          </div>
        </div>
      ) : (
        /* Revealed End Screen */
        <div className="mx-auto flex max-w-lg flex-col items-center rounded-3xl border border-rose-500/35 bg-gradient-to-b from-[#1D1018] via-[#12141E] to-[#0B0D14] p-6 sm:p-8 text-center shadow-2xl">
          <SpyEmblemSvg className="h-24 w-24 mb-3" />
          <div className="text-xs font-medium text-rose-300/80">
            {t.timerScreen.revealTitle}
          </div>

          {/* Spy Numbers */}
          <h2 className="mt-2 text-lg font-bold text-zinc-200">
            {spyPlayerNumbers.length > 1 ? t.timerScreen.spiesWere : t.timerScreen.spyWas}
          </h2>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5">
            {spyPlayerNumbers.map((num) => (
              <div
                key={num}
                className="rounded-xl border border-rose-500/45 bg-rose-500/15 px-4 py-2 text-lg sm:text-xl font-extrabold text-rose-300 tabular-nums"
              >
                {t.timerScreen.playerPrefix} {toLocalDigits(num, lang)}
              </div>
            ))}
          </div>

          {/* Secret Word */}
          <div className="mt-6 w-full rounded-2xl border border-amber-400/25 bg-[#090B10]/75 p-5">
            <div className="text-xs text-zinc-400">{t.timerScreen.secretWordWas}</div>
            <div className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-amber-300">
              {secretWord}
            </div>
            <div className="mt-2 text-xs text-zinc-400">
              {t.timerScreen.categoryWas}:{' '}
              <span className="font-semibold text-zinc-200">
                {t.categories[secretCategory].name}
              </span>
            </div>
          </div>

          {/* Next Round & Restart Buttons */}
          <div className="mt-7 flex w-full flex-col gap-3">
            <button
              type="button"
              onClick={onNextRoundSameSettings}
              className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-base font-bold text-zinc-950 transition-all hover:bg-amber-300 active:scale-[0.98]"
            >
              <RefreshCw className="h-5 w-5" />
              <span>{t.timerScreen.nextRoundSameSettings}</span>
            </button>
            <button
              type="button"
              onClick={onRestartGame}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-[#161A26] px-6 py-3 text-sm sm:text-base font-semibold text-zinc-200 transition-colors hover:border-white/25 hover:text-white active:scale-[0.98]"
            >
              <Home className="h-5 w-5" />
              <span>{t.timerScreen.restartGame}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
