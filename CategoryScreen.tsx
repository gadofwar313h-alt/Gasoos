import React, { useState } from 'react';
import {
  MapPin,
  Laugh,
  Utensils,
  Briefcase,
  PawPrint,
  KeyRound,
  Trophy,
  Film,
  Cpu,
  Mountain,
  Check,
  RotateCcw,
  ChevronLeft,
} from 'lucide-react';
import type { CategoryId, Language } from '../data/i18n';
import { TRANSLATIONS, toLocalDigits } from '../data/i18n';
import {
  CATEGORY_ORDER,
  WORD_BANK,
  getRemainingCount,
  getTotalUsedCount,
  type UsedWordsMap,
} from '../data/wordBank';

interface CategoryScreenProps {
  lang: Language;
  selectedCategories: CategoryId[];
  usedWordsMap: UsedWordsMap;
  onToggleCategory: (id: CategoryId) => void;
  onSelectAll: () => void;
  onDeselectAll: () => void;
  onResetHistory: () => void;
  onNext: () => void;
}

const CATEGORY_ICONS: Record<CategoryId, React.ComponentType<{ className?: string }>> = {
  places: MapPin,
  humor: Laugh,
  food: Utensils,
  jobs: Briefcase,
  animals: PawPrint,
  objects: KeyRound,
  sports: Trophy,
  movies: Film,
  tech: Cpu,
  nature: Mountain,
};

export const CategoryScreen: React.FC<CategoryScreenProps> = ({
  lang,
  selectedCategories,
  usedWordsMap,
  onToggleCategory,
  onSelectAll,
  onDeselectAll,
  onResetHistory,
  onNext,
}) => {
  const t = TRANSLATIONS[lang];
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [clearedNotice, setClearedNotice] = useState(false);
  const [validationError, setValidationError] = useState(false);

  const totalUsed = getTotalUsedCount(usedWordsMap);

  const handleResetClick = () => {
    if (!confirmingReset) {
      setConfirmingReset(true);
      return;
    }
    onResetHistory();
    setConfirmingReset(false);
    setClearedNotice(true);
    setTimeout(() => setClearedNotice(false), 3000);
  };

  const handleContinue = () => {
    if (selectedCategories.length === 0) {
      setValidationError(true);
      return;
    }
    setValidationError(false);
    onNext();
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-28 pt-4 sm:py-8">
      {/* Header & Controls */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-white/8 pb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-zinc-50 text-balance">
            {t.categoriesScreen.title}
          </h1>
          <p className="mt-1.5 text-sm text-zinc-400">
            {t.categoriesScreen.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setValidationError(false);
              onSelectAll();
            }}
            className="min-h-[44px] rounded-xl border border-white/10 bg-[#141824] px-4 py-2 text-xs sm:text-sm font-medium text-zinc-200 transition-colors hover:border-amber-400/40 hover:text-amber-200 whitespace-nowrap shrink-0"
          >
            {t.categoriesScreen.selectAll}
          </button>
          <button
            type="button"
            onClick={onDeselectAll}
            className="min-h-[44px] rounded-xl border border-white/10 bg-[#141824] px-4 py-2 text-xs sm:text-sm font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white whitespace-nowrap shrink-0"
          >
            {t.categoriesScreen.deselectAll}
          </button>
        </div>
      </div>

      {/* Category Grid */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORY_ORDER.map((catId) => {
          const isSelected = selectedCategories.includes(catId);
          const Icon = CATEGORY_ICONS[catId];
          const totalCount = WORD_BANK[lang][catId].length;
          const remaining = getRemainingCount(lang, catId, usedWordsMap);
          const catText = t.categories[catId];

          return (
            <button
              key={catId}
              type="button"
              role="checkbox"
              aria-checked={isSelected}
              onClick={() => {
                setValidationError(false);
                onToggleCategory(catId);
              }}
              className={`group flex min-h-[92px] w-full items-start gap-3.5 rounded-2xl border p-4 text-start transition-all duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                isSelected
                  ? 'border-amber-400/55 bg-[#181C29]'
                  : 'border-white/8 bg-[#11141D] hover:border-white/20 hover:bg-[#151925]'
              }`}
            >
              <div
                className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                  isSelected
                    ? 'border-amber-400/40 bg-amber-400/12 text-amber-300'
                    : 'border-white/10 bg-white/5 text-zinc-400 group-hover:text-zinc-200'
                }`}
              >
                <Icon className="h-5 w-5" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm sm:text-base font-semibold text-zinc-100 truncate">
                    {catText.name}
                  </span>
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      isSelected
                        ? 'border-amber-400 bg-amber-400 text-zinc-950'
                        : 'border-white/20 bg-transparent text-transparent'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </span>
                </div>

                <p className="mt-1 text-xs text-zinc-400 line-clamp-1">{catText.desc}</p>

                <div className="mt-2 flex items-center gap-2 text-xs text-zinc-500 tabular-nums">
                  <span>
                    {toLocalDigits(totalCount, lang)} {t.categoriesScreen.wordsCount}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className={remaining === 0 ? 'text-rose-400' : 'text-zinc-400'}>
                    {toLocalDigits(remaining, lang)} {t.categoriesScreen.remainingCount}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* History Reset & Validation Bar */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-white/8 bg-[#10131C] p-4">
        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-zinc-400 tabular-nums">
          <span>
            {toLocalDigits(selectedCategories.length, lang)} {t.categoriesScreen.selectedCount}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {toLocalDigits(totalUsed, lang)} {t.categoriesScreen.usedWordsTotal}
          </span>
          {clearedNotice && (
            <span className="text-emerald-400 font-medium">{t.categoriesScreen.historyCleared}</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {confirmingReset && (
            <button
              type="button"
              onClick={() => setConfirmingReset(false)}
              className="min-h-[44px] rounded-xl border border-white/10 px-3.5 py-2 text-xs font-medium text-zinc-300 hover:bg-white/5"
            >
              {t.back}
            </button>
          )}
          <button
            type="button"
            onClick={handleResetClick}
            disabled={totalUsed === 0 && !confirmingReset}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 disabled:opacity-40 disabled:cursor-not-allowed ${
              confirmingReset
                ? 'border-rose-500/60 bg-rose-500/15 text-rose-200 hover:bg-rose-500/25'
                : 'border-white/10 bg-[#161A26] text-zinc-300 hover:border-white/25 hover:text-white'
            }`}
          >
            <RotateCcw className="h-4 w-4" />
            <span>{confirmingReset ? t.categoriesScreen.resetConfirm : t.categoriesScreen.resetHistory}</span>
          </button>
        </div>
      </div>

      {validationError && (
        <p className="mt-3 text-sm font-medium text-rose-400" role="alert">
          {t.categoriesScreen.needOneCategory}
        </p>
      )}

      {/* Desktop Inline CTA + Mobile Sticky Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-white/8 bg-[#090B10]/95 p-3 backdrop-blur-md sm:static sm:mt-6 sm:border-t-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
        <div className="mx-auto flex max-w-5xl justify-end">
          <button
            type="button"
            onClick={handleContinue}
            className={`flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl px-7 py-3 text-sm sm:text-base font-bold transition-all active:scale-[0.98] whitespace-nowrap shrink-0 ${
              selectedCategories.length > 0
                ? 'bg-amber-400 text-zinc-950 hover:bg-amber-300 shadow-lg shadow-amber-500/10'
                : 'bg-zinc-800 text-zinc-400 cursor-not-allowed'
            }`}
          >
            <span>{t.categoriesScreen.nextToSettings}</span>
            <ChevronLeft className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
