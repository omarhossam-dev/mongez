import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Target, Timer, Coins, Palette, ArrowLeft } from 'lucide-react';
import ActionButton from '../components/ui/ActionButton';

const ONBOARDING_SEEN_KEY = 'enjaz_onboarding_seen_v1';

export function hasSeenOnboarding(): boolean {
  try {
    return localStorage.getItem(ONBOARDING_SEEN_KEY) === 'true';
  } catch {
    return true;
  }
}

export function markOnboardingSeen(): void {
  try {
    localStorage.setItem(ONBOARDING_SEEN_KEY, 'true');
  } catch {
    // تجاهل أي خطأ في التخزين المحلي
  }
}

const STEPS = [
  {
    title: '1. أنشئ مهامك وقسّمها',
    desc: 'أضف مهمة بتاريخ هدف وقسّمها لخطوات صغيرة، وتابعها على مسار الإنجاز.',
    icon: <Target className="w-6 h-6 text-[var(--color-primary)]" aria-hidden="true" />,
    bg: 'bg-[var(--color-primary-light)]',
  },
  {
    title: '2. ركّز وأنجز خطواتك',
    desc: 'استخدم مؤقت التركيز على مهمة فرعية أو موضوع حر وعلّم على المهام المنجزة.',
    icon: <Timer className="w-6 h-6 text-[var(--color-success-dark)]" aria-hidden="true" />,
    bg: 'bg-[var(--color-success-light)]',
  },
  {
    title: '3. اجمع العملات وغيّر الألوان',
    desc: 'احصل على +20 عملة عند إتمام مهمة و+10 عملات لكل ساعة تركيز، واشتري ثيمات من المتجر!',
    icon: <Coins className="w-6 h-6 text-[var(--color-accent-dark)]" aria-hidden="true" />,
    bg: 'bg-[var(--color-accent-light)]',
  },
  {
    title: '4. يعمل بدون إنترنت وسريع',
    desc: 'بياناتك محفوظة محلياً على جهازك وتصميمه خفيف ليعمل بسلاسة على كل الهواتف.',
    icon: <Palette className="w-6 h-6 text-slate-700" aria-hidden="true" />,
    bg: 'bg-slate-100',
  },
];

export default function WelcomePage() {
  const navigate = useNavigate();
  const [stepIndex, setStepIndex] = useState(0);

  const currentStep = STEPS[stepIndex];
  const isLastStep = stepIndex === STEPS.length - 1;

  const handleFinish = () => {
    markOnboardingSeen();
    navigate('/', { replace: true });
  };

  const handleNext = () => {
    if (isLastStep) {
      handleFinish();
    } else {
      setStepIndex((prev) => prev + 1);
    }
  };

  return (
    <section
      aria-labelledby="welcome-heading"
      className="min-h-[80vh] flex flex-col items-center justify-center px-4 py-8"
    >
      <div className="w-full max-w-md bg-[var(--color-surface)] border-2 border-[var(--color-border)] border-b-4 rounded-3xl p-6 shadow-xs space-y-6 text-center">
        <div className="space-y-1">
          <span className="inline-block px-3 py-1 rounded-full bg-[var(--color-primary-light)] text-[var(--color-primary-dark)] text-xs font-black">
            أهلاً بك في رحلتك 🚀
          </span>
          <h1
            id="welcome-heading"
            className="text-2xl font-black text-slate-900 pt-1"
          >
            كيف يعمل التطبيق؟
          </h1>
        </div>

        {/* الخطوة الحالية */}
        <div className="bg-slate-50 border-2 border-[var(--color-border)] rounded-3xl p-5 space-y-3">
          <div
            className={`w-14 h-14 mx-auto rounded-2xl flex items-center justify-center ${currentStep.bg}`}
          >
            {currentStep.icon}
          </div>
          <h2 className="text-lg font-black text-slate-800">
            {currentStep.title}
          </h2>
          <p className="text-sm font-semibold text-slate-600 leading-relaxed">
            {currentStep.desc}
          </p>
        </div>

        {/* مؤشر النقاط */}
        <div
          aria-hidden="true"
          className="flex items-center justify-center gap-2"
        >
          {STEPS.map((step, idx) => (
            <span
              key={step.title}
              className={`h-2.5 rounded-full transition-all ${
                idx === stepIndex
                  ? 'w-7 bg-[var(--color-primary)]'
                  : 'w-2.5 bg-slate-200'
              }`}
            />
          ))}
        </div>

        {/* أزرار التنقل */}
        <div className="flex items-center gap-3">
          {!isLastStep && (
            <ActionButton
              type="button"
              variant="ghost"
              onClick={handleFinish}
              className="py-3 px-4 text-sm"
            >
              تخطي
            </ActionButton>
          )}

          <ActionButton
            type="button"
            variant="primary"
            onClick={handleNext}
            className="flex-1 py-3 px-5 text-sm sm:text-base"
          >
            <span>{isLastStep ? 'ابدأ الآن!' : 'التالي'}</span>
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          </ActionButton>
        </div>
      </div>
    </section>
  );
}