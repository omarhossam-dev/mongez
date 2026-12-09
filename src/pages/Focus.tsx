import { useEffect, useState, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { Play, Pause, Square, Sparkles } from 'lucide-react';
import { db } from '../db/db';
import TextInput from '../components/ui/TextInput';
import ActionButton from '../components/ui/ActionButton';
import { saveFocusSession } from '../composables/useFocusAndStats';
import {
  requestFocusNotificationPermission,
  showFocusCompleteNotification,
} from '../composables/useFocusNotification';

const PRESET_MINUTES = [15, 25, 45, 60];

export default function FocusPage() {
  const [searchParams] = useSearchParams();
  const initialTaskId = Number(searchParams.get('taskId')) || undefined;

  const openTasks = useLiveQuery(
    () => db.tasks.filter((t) => !t.completed).toArray(),
    []
  );
  const missions = useLiveQuery(() => db.missions.toArray(), []);

  const missionMap = new Map(
    (missions ?? []).filter((m) => m.id !== undefined).map((m) => [m.id!, m.title])
  );

  const [selectedTaskId, setSelectedTaskId] = useState<number | 'custom'>(
    initialTaskId ?? 'custom'
  );
  const [customTopic, setCustomTopic] = useState('');
  const [targetMinutes, setTargetMinutes] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const notifiedForRunRef = useRef(false);

  const activeTopicLabel =
    selectedTaskId !== 'custom'
      ? (openTasks ?? []).find((t) => t.id === selectedTaskId)?.title
      : customTopic.trim() || undefined;

  useEffect(() => {
    if (initialTaskId) {
      setSelectedTaskId(initialTaskId);
    }
  }, [initialTaskId]);

  useEffect(() => {
    if (!isRunning) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isRunning]);

  useEffect(() => {
    if (secondsLeft === 0 && !notifiedForRunRef.current) {
      notifiedForRunRef.current = true;
      showFocusCompleteNotification(activeTopicLabel);
    }
  }, [secondsLeft, activeTopicLabel]);

  const handleToggleTimer = async () => {
    if (!isRunning) {
      if (secondsLeft === targetMinutes * 60) {
        notifiedForRunRef.current = false;
      }
      await requestFocusNotificationPermission();
      setIsRunning(true);
    } else {
      setIsRunning(false);
    }
  };

  const handleSelectPreset = (mins: number) => {
    setIsRunning(false);
    notifiedForRunRef.current = false;
    setTargetMinutes(mins);
    setSecondsLeft(mins * 60);
    setStatusMessage('');
  };

  const handleFinishAndSave = async () => {
    setIsRunning(false);
    notifiedForRunRef.current = false;
    const totalSeconds = targetMinutes * 60;
    const elapsedSeconds = Math.max(60, totalSeconds - secondsLeft);
    const elapsedMinutes = Math.max(1, Math.round(elapsedSeconds / 60));

    const chosenTask =
      selectedTaskId !== 'custom'
        ? (openTasks ?? []).find((t) => t.id === selectedTaskId)
        : undefined;

    const result = await saveFocusSession({
      missionId: chosenTask?.missionId,
      taskId: chosenTask?.id,
      customTopic:
        selectedTaskId === 'custom'
          ? customTopic.trim() || 'جلسة تركيز حرة'
          : undefined,
      durationMinutes: elapsedMinutes,
    });

    setSecondsLeft(targetMinutes * 60);
    setStatusMessage(
      result.coinsEarned > 0
        ? `تم حفظ ${elapsedMinutes} دقيقة تركيز وحصلت على +${result.coinsEarned} عملات ذهبية 🎉`
        : `تم حفظ ${elapsedMinutes} دقيقة تركيز بنجاح ✨`
    );
  };

  const minsDisplay = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secsDisplay = String(secondsLeft % 60).padStart(2, '0');

  return (
    <section aria-labelledby="focus-heading" className="w-full max-w-xl mx-auto pb-8 space-y-5">
      {/* رسم فريد خاص بصفحة التركيز: مدار تركيز وذروة هدوء */}
      <div aria-hidden="true" className="w-full flex justify-center select-none">
        <svg viewBox="0 0 360 72" className="w-full max-w-sm h-16 overflow-visible">
          <path
            d="M 24 54 C 95 14, 145 72, 180 34 C 215 -4, 265 62, 336 22"
            fill="none"
            stroke="var(--color-primary)"
            strokeWidth="3"
            strokeOpacity="0.25"
            strokeLinecap="round"
          />
          <circle cx="180" cy="34" r="16" fill="var(--color-accent-light)" stroke="var(--color-accent)" strokeWidth="2.5" />
          <circle cx="180" cy="34" r="6" fill="var(--color-primary)" />
          <circle cx="72" cy="40" r="4" fill="var(--color-accent)" opacity="0.7" />
          <circle cx="288" cy="38" r="4" fill="var(--color-primary)" opacity="0.5" />
        </svg>
      </div>

      <header className="bg-[var(--color-surface)] border-2 border-[var(--color-border)] border-b-4 rounded-3xl p-4 sm:p-5 shadow-xs flex items-center justify-between">
        <div>
          <h1 id="focus-heading" className="text-xl sm:text-2xl font-black text-slate-800">
            وقت التركيز
          </h1>
          <p className="text-xs sm:text-sm font-bold text-slate-500 mt-0.5">
            كل ساعة تركيز تمنحك +10 عملات ذهبية 🪙
          </p>
        </div>
        <span className="px-3 py-1.5 rounded-2xl bg-[var(--color-primary-light)] text-[var(--color-primary-dark)] text-xs font-black">
          +10 / ساعة
        </span>
      </header>

      {statusMessage && (
        <div
          role="status"
          className="p-3.5 rounded-2xl bg-[var(--color-success-light)] border-2 border-[var(--color-success)] text-[var(--color-success-dark)] text-sm font-extrabold flex items-center gap-2"
        >
          <Sparkles className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* بطاقة المؤقت وأزرار مشغل الميديا */}
      <div className="bg-[var(--color-surface)] border-2 border-[var(--color-border)] rounded-3xl p-5 sm:p-7 shadow-xs flex flex-col items-center space-y-6">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {PRESET_MINUTES.map((mins) => (
            <button
              key={mins}
              type="button"
              onClick={() => handleSelectPreset(mins)}
              className={`px-3.5 py-1.5 rounded-2xl text-xs font-black border-2 transition-all cursor-pointer ${
                targetMinutes === mins
                  ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary-dark)] border-b-4'
                  : 'bg-slate-50 text-slate-600 border-[var(--color-border)] hover:border-slate-300'
              }`}
            >
              {mins} دقيقة
            </button>
          ))}
        </div>

        <div
          aria-live="off"
          dir="ltr"
          className="w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-[var(--color-primary-light)]/60 border-4 border-[var(--color-primary)] border-b-8 flex flex-col items-center justify-center shadow-inner"
        >
          <span className="text-4xl sm:text-5xl font-black text-[var(--color-primary-dark)] tracking-wider">
            {minsDisplay}:{secsDisplay}
          </span>
          <span className="text-xs font-extrabold text-slate-500 mt-2" dir="rtl">
            {isRunning ? 'جاري التركيز...' : 'جاهز للانطلاق'}
          </span>
        </div>

        {/* أزرار مشغل الميديا: تشغيل / إيقاف مؤقت / إنهاء وحفظ */}
        <div className="flex items-center justify-center gap-3 w-full">
          <ActionButton
            type="button"
            variant="primary"
            onClick={handleToggleTimer}
            aria-label={isRunning ? 'إيقاف المؤقت مؤقتاً' : 'بدء جلسة التركيز'}
            className="px-6 py-3.5 text-base min-w-36"
          >
            {isRunning ? (
              <>
                <Pause className="w-5 h-5 fill-current" aria-hidden="true" />
                <span>إيقاف مؤقت</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5 fill-current" aria-hidden="true" />
                <span>بدء</span>
              </>
            )}
          </ActionButton>

          <ActionButton
            type="button"
            variant="accent"
            onClick={handleFinishAndSave}
            aria-label="إنهاء وحفظ جلسة التركيز"
            className="px-4 py-3.5 text-sm"
          >
            <Square className="w-4 h-4 fill-current" aria-hidden="true" />
            <span>حفظ الجلسة</span>
          </ActionButton>
        </div>
      </div>

      {/* اختيار مهمة فرعية أو موضوع حر */}
      <div className="bg-[var(--color-surface)] border-2 border-[var(--color-border)] rounded-3xl p-4 sm:p-6 shadow-xs space-y-4">
        <div>
          <label
            htmlFor="focus-task-select"
            className="block text-sm font-extrabold text-slate-800 mb-1.5"
          >
            ماذا ستركز عليه الآن؟
          </label>
          <select
            id="focus-task-select"
            value={selectedTaskId}
            onChange={(e) => {
              const val = e.target.value;
              setSelectedTaskId(val === 'custom' ? 'custom' : Number(val));
            }}
            className="w-full px-4 py-3 rounded-2xl bg-slate-50 border-2 border-[var(--color-border)] focus:bg-white focus:border-[var(--color-primary)] focus:outline-none text-sm font-bold text-slate-800"
          >
            <option value="custom">موضوع حر / شيء آخر أحدده بنفسي</option>
            {(openTasks ?? []).map((task) => {
              const missionTitle = missionMap.get(task.missionId);
              return (
                <option key={task.id} value={task.id}>
                  {task.title} {missionTitle ? `(${missionTitle})` : ''}
                </option>
              );
            })}
          </select>
        </div>

        {selectedTaskId === 'custom' && (
          <TextInput
            id="custom-focus-topic"
            label="حدد موضوع التركيز"
            type="text"
            value={customTopic}
            onChange={(e) => setCustomTopic(e.target.value)}
            placeholder="مثال: مراجعة قواعد النحو أو قراءة فصل..."
          />
        )}
      </div>
    </section>
  );
}