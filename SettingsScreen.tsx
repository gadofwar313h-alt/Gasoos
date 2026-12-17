import React from 'react';
import { Users, EyeOff, Clock, Tag, Minus, Plus, Play } from 'lucide-react';
import type { Language } from '../data/i18n';
import { TRANSLATIONS, toLocalDigits } from '../data/i18n';

interface SettingsScreenProps {
  lang: Language;
  playersCount: number;
  spiesCount: number;
  durationMinutes: number;
  showCategoryToSpy: boolean;
  onChangePlayers: (count: number) => void;
  onChangeSpies: (count: number) => void;
  onChangeDuration: (minutes: number) => void;
  onToggleShowCategory: () => void;
  onStartGame: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  lang,
  playersCount,
  spiesCount,
  durationMinutes,
  showCategoryToSpy,
  onChangePlayers,
  onChangeSpies,
  onChangeDuration,
  onToggleShowCategory,
  onStartGame,
}) => {
  const t = TRANSLATIONS[lang];
  const maxSpies = Math.max(1, Math.floor((playersCount - 1) / 2));

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-28 pt-4 sm:py-8">
      <div className="border-b border-white/8 pb-5">
        <h1 className="text-xl sm:text-2xl font-bold text-zinc-50 text-balance">
          {t.settingsScreen.title}
        </h1>
        <p className="mt-1.5 text-sm text-zinc-400">
          {t.settingsScreen.subtitle}
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4">
        {/* Players Stepper */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-white/8 bg-[#12151F] p-5">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-400/10 text-amber-300">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <div className="text-base font-semibold text-zinc-100">
                {t.settingsScreen.playersLabel}
              </div>
              <div className="text-xs text-zinc-400 tabular-nums">
                {toLocalDigits(3, lang)} – {toLocalDigits(15, lang)} {t.settingsScreen.playersUnit}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3">
            <button
              type="button"
              onClick={() => onChangePlayers(Math.max(3, playersCount - 1))}
              disabled={playersCount <= 3}
              aria-label="-"
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/12 bg-[#1A1F2E] text-zinc-100 transition-colors hover:border-amber-400/50 active:scale-95 disabled:opacity-35 disabled:cursor-not-allowed"
            >
              <Minus className="h-5 w-5" />
            </button>
            <div className="min-w-[84px] text-center text-xl font-bold text-zinc-50 tabular-nums">
              {toLocalDigits(playersCount, lang)} <span className="text-xs font-normal text-zinc-400">{t.settingsScreen.playersUnit}</span>
            </div>
            <button
              type="button"
              onClick={() => onChangePlayers(Math.min(15, playersCount + 1))}
              disabled={playersCount >= 15}
              aria-label="+"
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/12 bg-[#1A1F2E] text-zinc-100 transition-colors hover:border-amber-400/50 active:scale-95 disabled:opacity-35 disabled:cursor-not-allowed"
            >
              <Plus className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Spies Stepper */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-white/8 bg-[#12151F] p-5">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/12 text-rose-300">
              <EyeOff className="h-5 w-5" />
            </div>
            <div>
              <div className="text-base font-semibold text-zinc-100">
                {t.settingsScreen.spiesLabel}
              </div>
              <div className="text-xs text-zinc-400 tabular-nums">
                {t.settingsScreen.spiesMaxHint} ({toLocalDigits(1, lang)} – {toLocalDigits(maxSpies, lang)})
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3">
            <button
              type="button"
              onClick={() => onChangeSpies(Math.max(1, spiesCount - 1))}
              disabled={spiesCount <= 1}
              aria-label="-"
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/12 bg-[#1A1F2E] text-zinc-100 transition-colors hover:border-rose-400/50 active:scale-95 disabled:opacity-35 disabled:cursor-not-allowed"
            >
              <Minus className="h-5 w-5" />
            </button>
            <div className="min-w-[84px] text-center text-xl font-bold text-rose-300 tabular-nums">
              {toLocalDigits(spiesCount, lang)} <span className="text-xs font-normal text-zinc-400">{t.settingsScreen.spiesUnit}</span>
            </div>
            <button
              type="button"
              onClick={() => onChangeSpies(Math.min(maxSpies, spiesCount + 1))}
              disabled={spiesCount >= maxSpies}
              aria-label="+"
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/12 bg-[#1A1F2E] text-zinc-100 transition-colors hover:border-rose-400/50 active:scale-95 disabled:opacity-35 disabled:cursor-not-allowed"
            >
              <Plus className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Duration Stepper */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-white/8 bg-[#12151F] p-5">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/5 text-zinc-200">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <div className="text-base font-semibold text-zinc-100">
                {t.settingsScreen.durationLabel}
              </div>
              <div className="text-xs text-zinc-400 tabular-nums">
                {toLocalDigits(2, lang)} – {toLocalDigits(15, lang)} {t.settingsScreen.durationUnit}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3">
            <button
              type="button"
              onClick={() => onChangeDuration(Math.max(2, durationMinutes - 1))}
              disabled={durationMinutes <= 2}
              aria-label="-"
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/12 bg-[#1A1F2E] text-zinc-100 transition-colors hover:border-amber-400/50 active:scale-95 disabled:opacity-35 disabled:cursor-not-allowed"
            >
              <Minus className="h-5 w-5" />
            </button>
            <div className="min-w-[84px] text-center text-xl font-bold text-zinc-50 tabular-nums">
              {toLocalDigits(durationMinutes, lang)} <span className="text-xs font-normal text-zinc-400">{t.settingsScreen.durationUnit}</span>
            </div>
            <button
              type="button"
              onClick={() => onChangeDuration(Math.min(15, durationMinutes + 1))}
              disabled={durationMinutes >= 15}
              aria-label="+"
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/12 bg-[#1A1F2E] text-zinc-100 transition-colors hover:border-amber-400/50 active:scale-95 disabled:opacity-35 disabled:cursor-not-allowed"
            >
              <Plus className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Toggle Show Category To Spy */}
        <button
          type="button"
          role="switch"
          aria-checked={showCategoryToSpy}
          onClick={onToggleShowCategory}
          className="flex min-h-[76px] w-full items-center justify-between gap-4 rounded-2xl border border-white/8 bg-[#12151F] p-5 text-start transition-colors hover:border-white/20"
        >
          <div className="flex items-start gap-3.5">
            <div
              className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                showCategoryToSpy
                  ? 'border-amber-400/30 bg-amber-400/12 text-amber-300'
                  : 'border-white/12 bg-white/5 text-zinc-400'
              }`}
            >
              <Tag className="h-5 w-5" />
            </div>
            <div>
              <div className="text-base font-semibold text-zinc-100">
                {t.settingsScreen.showCategoryToSpy}
              </div>
              <p className="mt-1 text-xs sm:text-sm text-zinc-400">
                {t.settingsScreen.showCategoryDesc}
              </p>
            </div>
          </div>

          <div
            dir="ltr"
            className={`relative h-7 w-13 shrink-0 rounded-full border transition-colors duration-200 ${
              showCategoryToSpy
                ? 'border-amber-400 bg-amber-400'
                : 'border-white/20 bg-zinc-800'
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 h-5.5 w-5.5 rounded-full bg-zinc-950 transition-transform duration-200 ${
                showCategoryToSpy ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </div>
        </button>
      </div>

      {/* Summary & Primary Action */}
      <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-white/8 bg-[#090B10]/95 p-3 backdrop-blur-md sm:static sm:mt-8 sm:border-t-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
        <div className="mx-auto flex max-w-3xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="hidden sm:flex items-center gap-2 text-sm text-zinc-400 tabular-nums">
            <span>{t.settingsScreen.summaryLine}</span>
            <span className="font-semibold text-zinc-100">
              {toLocalDigits(playersCount, lang)} {t.settingsScreen.playersUnit}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-rose-300">
              {toLocalDigits(spiesCount, lang)} {t.settingsScreen.spiesUnit}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-zinc-100">
              {toLocalDigits(durationMinutes, lang)} {t.settingsScreen.durationUnit}
            </span>
          </div>

          <button
            type="button"
            onClick={onStartGame}
            className="flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-amber-400 px-8 py-3 text-base font-bold text-zinc-950 shadow-lg shadow-amber-500/10 transition-all hover:bg-amber-300 active:scale-[0.98] whitespace-nowrap shrink-0"
          >
            <Play className="h-5 w-5 fill-current" />
            <span>{t.settingsScreen.startDealing}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
