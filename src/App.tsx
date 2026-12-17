import { useEffect, useState } from 'react';
import { Volume2, VolumeX, ArrowRight, Globe } from 'lucide-react';
import type { CategoryId, Language } from './data/i18n';
import { TRANSLATIONS } from './data/i18n';
import {
  CATEGORY_ORDER,
  getUsedWordsMap,
  pickRandomWord,
  resetUsedWordsHistory,
  type UsedWordsMap,
} from './data/wordBank';
import { LanguageScreen } from './components/LanguageScreen';
import { CategoryScreen } from './components/CategoryScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { DealingScreen } from './components/DealingScreen';
import { TimerRevealScreen } from './components/TimerRevealScreen';
import { PWAInstallButton, OfflineIndicator } from './components/PWAInstallButton';
import { unlockAudioContext } from './utils/audio';

type GameStage = 'LANGUAGE' | 'CATEGORIES' | 'SETTINGS' | 'DEALING' | 'TIMER';

interface ActiveRound {
  roundId: number;
  secretWord: string;
  secretCategory: CategoryId;
  spyPlayerNumbers: number[];
  firstQuestioner: number;
  exhaustedNotice: boolean;
}

function pickRandomSpies(playersCount: number, spiesCount: number): number[] {
  const pool = Array.from({ length: playersCount }, (_, i) => i + 1);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, spiesCount).sort((a, b) => a - b);
}

export default function App() {
  const [lang, setLang] = useState<Language>('fa');
  const [stage, setStage] = useState<GameStage>('LANGUAGE');
  const [selectedCategories, setSelectedCategories] = useState<CategoryId[]>(['places', 'humor', 'food']);
  const [usedWordsMap, setUsedWordsMap] = useState<UsedWordsMap>(() => getUsedWordsMap('fa'));

  const [playersCount, setPlayersCount] = useState<number>(5);
  const [spiesCount, setSpiesCount] = useState<number>(1);
  const [durationMinutes, setDurationMinutes] = useState<number>(5);
  const [showCategoryToSpy, setShowCategoryToSpy] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  const [activeRound, setActiveRound] = useState<ActiveRound | null>(null);

  const t = TRANSLATIONS[lang];

  // Sync HTML lang/dir and document title whenever language changes
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = 'rtl';
    document.title = `${t.appName} | ${t.appSubtitle}`;
    setUsedWordsMap(getUsedWordsMap(lang));
  }, [lang, t.appName, t.appSubtitle]);

  const handleSelectLanguage = (chosen: Language) => {
    unlockAudioContext();
    setLang(chosen);
    setUsedWordsMap(getUsedWordsMap(chosen));
    setStage('CATEGORIES');
  };

  const handleToggleCategory = (id: CategoryId) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSelectAllCategories = () => {
    setSelectedCategories([...CATEGORY_ORDER]);
  };

  const handleDeselectAllCategories = () => {
    setSelectedCategories([]);
  };

  const handleResetHistory = () => {
    resetUsedWordsHistory(lang);
    setUsedWordsMap({});
  };

  const handleChangePlayers = (nextPlayers: number) => {
    setPlayersCount(nextPlayers);
    const maxSpies = Math.max(1, Math.floor((nextPlayers - 1) / 2));
    if (spiesCount > maxSpies) {
      setSpiesCount(maxSpies);
    }
  };

  const startNewRound = () => {
    unlockAudioContext();
    const categoriesToUse = selectedCategories.length > 0 ? selectedCategories : CATEGORY_ORDER;
    const picked = pickRandomWord(lang, categoriesToUse);
    const spies = pickRandomSpies(playersCount, spiesCount);
    const starter = Math.floor(Math.random() * playersCount) + 1;

    setUsedWordsMap(getUsedWordsMap(lang));
    setActiveRound({
      roundId: Date.now(),
      secretWord: picked.word,
      secretCategory: picked.category,
      spyPlayerNumbers: spies,
      firstQuestioner: starter,
      exhaustedNotice: picked.exhaustedAndReset,
    });
    setStage('DEALING');
  };

  const handleBack = () => {
    if (stage === 'CATEGORIES') setStage('LANGUAGE');
    else if (stage === 'SETTINGS') setStage('CATEGORIES');
    else if (stage === 'DEALING') setStage('SETTINGS');
    else if (stage === 'TIMER') setStage('SETTINGS');
  };

  const handleSwitchLanguageQuick = () => {
    const nextLang: Language = lang === 'fa' ? 'ar' : 'fa';
    setLang(nextLang);
    setUsedWordsMap(getUsedWordsMap(nextLang));
  };

  return (
    <div className="min-h-screen bg-[#090B10] text-zinc-100 flex flex-col">
      {/* Compact Sticky Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/8 bg-[#090B10]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4">
          <div className="flex items-center gap-2 min-w-0">
            {stage !== 'LANGUAGE' && (
              <button
                type="button"
                onClick={handleBack}
                aria-label={t.back}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-zinc-300 transition-colors hover:bg-white/6 hover:text-white"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            )}
            <span className="text-lg font-extrabold tracking-tight text-zinc-50 whitespace-nowrap shrink-0">
              {t.appName}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {stage !== 'DEALING' && stage !== 'TIMER' && (
              <>
                <PWAInstallButton lang={lang} />
                <button
                  type="button"
                  onClick={handleSwitchLanguageQuick}
                  className="flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/10 bg-[#12151F] px-3 py-1.5 text-xs font-semibold text-zinc-200 transition-colors hover:border-amber-400/40 whitespace-nowrap shrink-0"
                >
                  <Globe className="h-4 w-4 text-amber-300" />
                  <span>{lang === 'fa' ? 'العربية' : 'فارسی'}</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => {
                unlockAudioContext();
                setSoundEnabled((s) => !s);
              }}
              aria-label={soundEnabled ? t.soundOn : t.soundOff}
              title={soundEnabled ? t.soundOn : t.soundOff}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#12151F] text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
            >
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4 text-zinc-500" />}
            </button>
          </div>
        </div>
        <OfflineIndicator lang={lang} />
      </header>

      {/* Main Stage Container */}
      <main className="flex-1">
        {stage === 'LANGUAGE' && (
          <LanguageScreen currentLang={lang} onSelectLanguage={handleSelectLanguage} />
        )}

        {stage === 'CATEGORIES' && (
          <CategoryScreen
            lang={lang}
            selectedCategories={selectedCategories}
            usedWordsMap={usedWordsMap}
            onToggleCategory={handleToggleCategory}
            onSelectAll={handleSelectAllCategories}
            onDeselectAll={handleDeselectAllCategories}
            onResetHistory={handleResetHistory}
            onNext={() => setStage('SETTINGS')}
          />
        )}

        {stage === 'SETTINGS' && (
          <SettingsScreen
            lang={lang}
            playersCount={playersCount}
            spiesCount={spiesCount}
            durationMinutes={durationMinutes}
            showCategoryToSpy={showCategoryToSpy}
            onChangePlayers={handleChangePlayers}
            onChangeSpies={setSpiesCount}
            onChangeDuration={setDurationMinutes}
            onToggleShowCategory={() => setShowCategoryToSpy((v) => !v)}
            onStartGame={startNewRound}
          />
        )}

        {stage === 'DEALING' && activeRound && (
          <DealingScreen
            key={activeRound.roundId}
            lang={lang}
            playersCount={playersCount}
            spyPlayerNumbers={activeRound.spyPlayerNumbers}
            secretWord={activeRound.secretWord}
            secretCategory={activeRound.secretCategory}
            showCategoryToSpy={showCategoryToSpy}
            soundEnabled={soundEnabled}
            onFinishDealing={() => setStage('TIMER')}
          />
        )}

        {stage === 'TIMER' && activeRound && (
          <TimerRevealScreen
            key={activeRound.roundId}
            lang={lang}
            playersCount={playersCount}
            durationMinutes={durationMinutes}
            firstQuestioner={activeRound.firstQuestioner}
            spyPlayerNumbers={activeRound.spyPlayerNumbers}
            secretWord={activeRound.secretWord}
            secretCategory={activeRound.secretCategory}
            exhaustedNotice={activeRound.exhaustedNotice}
            soundEnabled={soundEnabled}
            onNextRoundSameSettings={startNewRound}
            onRestartGame={() => setStage('CATEGORIES')}
          />
        )}
      </main>
    </div>
  );
}
