import React from 'react';
import { Globe, ChevronLeft } from 'lucide-react';
import type { Language, Translations } from '../data/i18n';
import { TRANSLATIONS } from '../data/i18n';
import { JokerCardFrontSvg } from './JokerCardSvg';

interface LanguageScreenProps {
  currentLang: Language;
  onSelectLanguage: (lang: Language) => void;
}

export const LanguageScreen: React.FC<LanguageScreenProps> = ({ currentLang, onSelectLanguage }) => {
  const t: Translations = TRANSLATIONS[currentLang];

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-6 sm:py-12">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Emblem & Intro */}
        <div className="flex flex-col items-center text-center lg:col-span-5 lg:items-start lg:text-start">
          <div className="mb-6 w-36 sm:w-44 animate-subtle-float">
            <JokerCardFrontSvg className="w-full h-auto drop-shadow-[0_18px_36px_rgba(225,29,72,0.18)]" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-50 text-balance">
            {t.langScreen.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-400 max-w-md">
            {t.langScreen.subtitle}
          </p>
        </div>

        {/* Language Cards */}
        <div className="flex flex-col gap-4 lg:col-span-7">
          <button
            type="button"
            onClick={() => onSelectLanguage('fa')}
            className="group relative flex min-h-[104px] w-full items-center justify-between gap-4 rounded-2xl border border-amber-400/25 bg-[#12151F] p-5 sm:p-6 text-start transition-all duration-200 hover:border-amber-400/60 hover:bg-[#171B28] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-300 border border-amber-400/25">
                <Globe className="h-6 w-6" />
              </div>
              <div>
                <div className="text-xl font-bold text-zinc-50">
                  {TRANSLATIONS.fa.langScreen.persianTitle}
                </div>
                <div className="mt-1 text-xs sm:text-sm text-zinc-400">
                  {TRANSLATIONS.fa.langScreen.persianDesc}
                </div>
              </div>
            </div>
            <ChevronLeft className="h-5 w-5 shrink-0 text-zinc-500 transition-transform duration-200 group-hover:-translate-x-1 group-hover:text-amber-300" />
          </button>

          <button
            type="button"
            onClick={() => onSelectLanguage('ar')}
            className="group relative flex min-h-[104px] w-full items-center justify-between gap-4 rounded-2xl border border-rose-400/25 bg-[#12151F] p-5 sm:p-6 text-start transition-all duration-200 hover:border-rose-400/60 hover:bg-[#171B28] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-rose-500/10 text-rose-300 border border-rose-400/25">
                <Globe className="h-6 w-6" />
              </div>
              <div>
                <div className="text-xl font-bold text-zinc-50">
                  {TRANSLATIONS.ar.langScreen.arabicTitle}
                </div>
                <div className="mt-1 text-xs sm:text-sm text-zinc-400">
                  {TRANSLATIONS.ar.langScreen.arabicDesc}
                </div>
              </div>
            </div>
            <ChevronLeft className="h-5 w-5 shrink-0 text-zinc-500 transition-transform duration-200 group-hover:-translate-x-1 group-hover:text-rose-300" />
          </button>

          <div className="mt-2 rounded-xl border border-white/8 bg-[#0E1018] p-4 text-xs sm:text-sm leading-relaxed text-zinc-400">
            {t.langScreen.rulesSummary}
          </div>
        </div>
      </div>
    </div>
  );
};
