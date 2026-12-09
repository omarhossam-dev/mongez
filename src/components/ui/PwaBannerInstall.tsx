import { useEffect, useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import ActionButton from './ActionButton';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const DISMISSED_KEY = 'enjaz_pwa_banner_dismissed_v1';

function isStandaloneMode(): boolean {
  if (typeof window === 'undefined') return false;
  const iosStandalone =
    'standalone' in window.navigator &&
    Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone);
  const displayStandalone = window.matchMedia('(display-mode: standalone)').matches;
  return iosStandalone || displayStandalone;
}

function isIosSafari(): boolean {
  if (typeof window === 'undefined') return false;
  const ua = window.navigator.userAgent;
  const isAppleDevice = /iPad|iPhone|iPod/.test(ua);
  const isWebKit = /WebKit/.test(ua) && !/CriOS|FxiOS|OPiOS|EdgiOS/.test(ua);
  return isAppleDevice && isWebKit;
}

export default function PwaInstallBanner() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [showIosGuide, setShowIosGuide] = useState(false);
  const [dismissed, setDismissed] = useState<boolean>(() => {
    if (isStandaloneMode()) return true;
    try {
      return localStorage.getItem(DISMISSED_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (dismissed || isStandaloneMode()) return;

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setShowIosGuide(false);
      setDismissed(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    if (isIosSafari()) {
      setShowIosGuide(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, [dismissed]);

  const handleDismiss = () => {
    setDismissed(true);
    setShowIosGuide(false);
    try {
      localStorage.setItem(DISMISSED_KEY, 'true');
    } catch {
      // Ignore storage errors on restricted mobile browsers
    }
  };

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    if (outcome === 'accepted') {
      handleDismiss();
    }
  };

  if (dismissed || (!deferredPrompt && !showIosGuide)) {
    return null;
  }

  return (
    <aside
      aria-label="تثبيت التطبيق على الهاتف"
      className="bg-[var(--color-surface)] border-2 border-[var(--color-border)] border-b-4 rounded-3xl p-4 mb-4 shadow-xs"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[var(--color-primary-light)] text-[var(--color-primary)] flex items-center justify-center shrink-0 mt-0.5">
            {deferredPrompt ? (
              <Download className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Share className="w-5 h-5" aria-hidden="true" />
            )}
          </div>

          <div className="space-y-1">
            <h2 className="text-sm sm:text-base font-black text-slate-800">
              ثبّت التطبيق للوصول السريع بدون إنترنت
            </h2>
            {deferredPrompt ? (
              <p className="text-xs font-semibold text-slate-600">
                أضفه إلى شاشتك الرئيسية ليفتح كالتطبيقات بسرعة وأداء أفضل.
              </p>
            ) : (
              <p className="text-xs font-semibold text-slate-600 leading-relaxed">
                اضغط على زر <span className="font-black text-slate-800">مشاركة</span>{' '}
                في سفاري ثم اختر{' '}
                <span className="font-black text-slate-800">إضافة إلى الشاشة الرئيسية</span>.
              </p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label="إخفاء تنبيه تثبيت التطبيق"
          className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {deferredPrompt && (
        <div className="mt-3 flex items-center gap-2">
          <ActionButton
            type="button"
            variant="primary"
            onClick={handleInstallClick}
            className="py-2 px-4 text-xs sm:text-sm"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>تثبيت الآن</span>
          </ActionButton>
          <ActionButton
            type="button"
            variant="ghost"
            onClick={handleDismiss}
            className="py-2 px-3 text-xs"
          >
            لاحقاً
          </ActionButton>
        </div>
      )}
    </aside>
  );
}