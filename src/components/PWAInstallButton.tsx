import React, { useState } from 'react';
import { Download, Share, MoreVertical, X, Smartphone, WifiOff } from 'lucide-react';
import type { Language } from '../data/i18n';
import { usePWAInstall, useOnlineStatus } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  lang: Language;
}

const PWA_COPY = {
  fa: {
    installBtn: 'نصب برنامه',
    modalTitle: 'نصب روی صفحه اصلی گوشی',
    modalDesc: 'این بازی به‌صورت کامل روی گوشی شما نصب می‌شود و بدون اینترنت هم اجرا می‌گردد.',
    iosTitle: 'آیفون و آیپد (Safari)',
    iosStep1: '۱. در نوار پایین مرورگر سافاری روی دکمه اشتراک‌گذاری (Share) بزنید.',
    iosStep2: '۲. به پایین اسکرول کرده و گزینه «Add to Home Screen» را انتخاب کنید.',
    androidTitle: 'اندروید (Chrome)',
    androidStep1: '۱. روی منوی سه‌نقطه گوشه بالا در مرورگر کروم بزنید.',
    androidStep2: '۲. گزینه «نصب برنامه» (Install app) یا «افزودن به صفحه اصلی» را بزنید.',
    iframeNote: 'اگر برنامه را داخل پیش‌نمایش می‌بینید، ابتدا لینک برنامه را مستقیماً در مرورگر گوشی باز کنید.',
    close: 'متوجه شدم',
    offlineText: 'حالت آفلاین · بازی بدون اینترنت فعال است',
  },
  ar: {
    installBtn: 'تثبيت التطبيق',
    modalTitle: 'تثبيت اللعبة على الشاشة الرئيسية',
    modalDesc: 'يُثبّت هذا التطبيق على هاتفك مثل أي برنامج ويعمل بدون إنترنت.',
    iosTitle: 'آيفون وآيباد (Safari)',
    iosStep1: '١. اضغط على زر المشاركة (Share) في شريط متصفح سفاري.',
    iosStep2: '٢. مرر للأسفل واختر «إضافة إلى الشاشة الرئيسية» (Add to Home Screen).',
    androidTitle: 'أندرويد (Chrome)',
    androidStep1: '١. اضغط على قائمة النقاط الثلاث أعلى متصفح كروم.',
    androidStep2: '٢. اختر «تثبيت التطبيق» (Install app) أو «إضافة إلى الشاشة الرئيسية».',
    iframeNote: 'إذا كنت تشاهد التطبيق داخل نافذة المعاينة، افتح رابط التطبيق مباشرة في متصفح الهاتف أولاً.',
    close: 'فهمت',
    offlineText: 'وضع عدم الاتصال · اللعبة تعمل بدون إنترنت',
  },
};

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ lang }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const copy = PWA_COPY[lang];

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (!accepted) return;
      return;
    }
    setShowGuide(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="flex min-h-[44px] items-center gap-1.5 rounded-xl border border-amber-400/35 bg-amber-400/12 px-3 py-1.5 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-400/20 whitespace-nowrap shrink-0"
      >
        <Download className="h-4 w-4 shrink-0" />
        <span>{copy.installBtn}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-white/12 bg-[#12151F] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-amber-300">
                  <Smartphone className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-bold text-zinc-50">{copy.modalTitle}</h2>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label={copy.close}
                className="flex h-10 w-10 items-center justify-center rounded-xl text-zinc-400 hover:bg-white/8 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-zinc-400">
              {copy.modalDesc}
            </p>

            <div className="mt-4 space-y-3">
              {isIOS ? (
                <div className="rounded-2xl border border-white/8 bg-[#0C0F17] p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-amber-300">
                    <Share className="h-4 w-4" />
                    <span>{copy.iosTitle}</span>
                  </div>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-zinc-300">
                    {copy.iosStep1}
                    <br />
                    {copy.iosStep2}
                  </p>
                </div>
              ) : (
                <>
                  <div className="rounded-2xl border border-white/8 bg-[#0C0F17] p-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-amber-300">
                      <MoreVertical className="h-4 w-4" />
                      <span>{copy.androidTitle}</span>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-zinc-300">
                      {copy.androidStep1}
                      <br />
                      {copy.androidStep2}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/8 bg-[#0C0F17] p-4">
                    <div className="flex items-center gap-2 text-sm font-semibold text-zinc-200">
                      <Share className="h-4 w-4 text-zinc-400" />
                      <span>{copy.iosTitle}</span>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-zinc-400">
                      {copy.iosStep1}
                      <br />
                      {copy.iosStep2}
                    </p>
                  </div>
                </>
              )}
            </div>

            <p className="mt-4 text-xs leading-relaxed text-zinc-400">{copy.iframeNote}</p>

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 flex min-h-[46px] w-full items-center justify-center rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-bold text-zinc-950 hover:bg-amber-300"
            >
              {copy.close}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC<{ lang: Language }> = ({ lang }) => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="border-b border-amber-400/20 bg-amber-500/10 px-4 py-2 text-center text-xs font-medium text-amber-200 flex items-center justify-center gap-2">
      <WifiOff className="h-3.5 w-3.5 shrink-0" />
      <span>{PWA_COPY[lang].offlineText}</span>
    </div>
  );
};
