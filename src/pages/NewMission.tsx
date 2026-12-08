import { useState, type SyntheticEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Plus, Trash2, Calendar, Target, ListChecks } from 'lucide-react';
import TextInput from '../components/ui/TextInput';
import ActionButton from '../components/ui/ActionButton';
import {
  createMissionWithSubtasks,
  type NewSubTaskInput,
} from '../composables/useCreateMission';

const MAX_MISSION_TITLE_LENGTH = 36;

export default function NewMissionPage() {
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');
  const [subtasks, setSubtasks] = useState<NewSubTaskInput[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleAddSubtask = () => {
    setSubtasks((prev) => [...prev, { title: '', shortDesc: '' }]);
  };

  const handleSubtaskChange = (
    index: number,
    field: keyof NewSubTaskInput,
    value: string
  ) => {
    setSubtasks((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, [field]: value } : item))
    );
  };

  const handleRemoveSubtask = (index: number) => {
    setSubtasks((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');

    if (!title.trim()) {
      setErrorMsg('اكتب عنواناً للمهمة أولاً يا بطل 🎯');
      return;
    }

    if (!deadline) {
      setErrorMsg('اختر تاريخ نهاية الهدف 📅');
      return;
    }

    try {
      setIsSaving(true);
      await createMissionWithSubtasks({
        title,
        description,
        deadline,
        subtasks,
      });
      navigate('/');
    } catch {
      setErrorMsg('حدث خطأ أثناء حفظ المهمة، حاول مرة أخرى.');
      setIsSaving(false);
    }
  };

  return (
    <section
      aria-labelledby="new-mission-heading"
      className="w-full max-w-xl mx-auto pb-8"
    >
      {/* الهيدر مع زر X أعلى اليمين للرجوع للرئيسية */}
      <header className="flex items-center justify-between bg-[var(--color-surface)] border-2 border-[var(--color-border)] border-b-4 rounded-3xl p-4 mb-6 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[var(--color-primary-light)] border-2 border-[var(--color-primary)]/30 flex items-center justify-center text-[var(--color-primary)]">
            <Target className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h1
              id="new-mission-heading"
              className="text-xl sm:text-2xl font-black text-slate-800"
            >
              مهمة جديدة
            </h1>
            <p className="text-xs font-bold text-slate-500">
              حدد هدفك وقسّمه لخطوات سهلة ✨
            </p>
          </div>
        </div>

        <Link
          to="/"
          aria-label="العودة إلى الصفحة الرئيسية"
          className="w-11 h-11 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-200 border-b-4 active:translate-y-0.5 active:border-b-2 flex items-center justify-center transition-all"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </Link>
      </header>

      {/* نموذج إنشاء المهمة */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-[var(--color-surface)] border-2 border-[var(--color-border)] rounded-3xl p-4 sm:p-6 shadow-xs space-y-5"
      >
        {errorMsg && (
          <div
            role="alert"
            className="p-3.5 rounded-2xl bg-[var(--color-danger-light)] border-2 border-[var(--color-danger)] text-[var(--color-danger-dark)] text-sm font-extrabold"
          >
            {errorMsg}
          </div>
        )}

        <TextInput
          id="mission-title"
          label="عنوان المهمة"
          type="text"
          maxLength={MAX_MISSION_TITLE_LENGTH}
          counterText={`${title.length}/${MAX_MISSION_TITLE_LENGTH}`}
          helperText="اجعله قصيراً وواضحاً ليظهر بشكل مرتب على مسار المهام."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="مثال: إنهاء واجب الرياضيات"
          required
        />

        <div>
          <label
            htmlFor="mission-desc"
            className="block text-sm font-extrabold text-slate-800 mb-1.5"
          >
            وصف المهمة
          </label>
          <textarea
            id="mission-desc"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="اكتب تفاصيل إضافية أو ملاحظات تساعدك على إنجازها..."
            className="w-full px-4 py-3 rounded-2xl bg-slate-50 border-2 border-[var(--color-border)] focus:bg-white focus:border-[var(--color-primary)] focus:outline-none text-slate-800 font-semibold text-sm transition-colors resize-none"
          />
        </div>

        <TextInput
          id="mission-deadline"
          label="تاريخ نهاية الهدف"
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          required
        />

        {/* قسم المهام الفرعية */}
        <div className="pt-2 border-t-2 border-slate-100">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2">
              <ListChecks className="w-5 h-5 text-[var(--color-accent-dark)]" aria-hidden="true" />
              <h2 className="text-base font-black text-slate-800">
                المهام الفرعية ({subtasks.length})
              </h2>
            </div>

            <ActionButton
              type="button"
              variant="accent"
              onClick={handleAddSubtask}
              className="px-3.5 py-2 text-xs sm:text-sm"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>إضافة مهمة فرعية</span>
            </ActionButton>
          </div>

          {subtasks.length === 0 ? (
            <p className="text-xs font-bold text-slate-400 bg-slate-50 rounded-2xl p-3.5 text-center border border-dashed border-slate-200">
              يمكنك تقسيم المهمة إلى خطوات صغيرة أو الاكتفاء بالمهمة الرئيسية.
            </p>
          ) : (
            <ul className="space-y-3">
              {subtasks.map((task, index) => (
                <li
                  key={index}
                  className="p-3.5 rounded-2xl bg-slate-50 border-2 border-[var(--color-border)] space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-black text-[var(--color-primary)]">
                      خطوة #{index + 1}
                    </span>
                    <ActionButton
                      type="button"
                      variant="danger"
                      onClick={() => handleRemoveSubtask(index)}
                      aria-label={`حذف المهمة الفرعية رقم ${index + 1}`}
                      className="p-1.5"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </ActionButton>
                  </div>

                  <TextInput
                    id={`subtask-title-${index}`}
                    label={`عنوان المهمة الفرعية ${index + 1}`}
                    type="text"
                    value={task.title}
                    onChange={(e) =>
                      handleSubtaskChange(index, 'title', e.target.value)
                    }
                    placeholder="عنوان المهمة الفرعية..."
                    className="!bg-white !py-2.5 !text-sm"
                  />

                  <TextInput
                    id={`subtask-desc-${index}`}
                    label={`وصف مختصر للمهمة الفرعية ${index + 1}`}
                    type="text"
                    value={task.shortDesc}
                    onChange={(e) =>
                      handleSubtaskChange(index, 'shortDesc', e.target.value)
                    }
                    placeholder="وصف مختصر (اختياري)..."
                    className="!bg-white !py-2 !text-xs sm:!text-sm !font-semibold"
                  />
                </li>
              ))}
            </ul>
          )}
        </div>

        <ActionButton
          type="submit"
          variant="primary"
          disabled={isSaving}
          className="w-full py-3.5 px-6 text-base shadow-md"
        >
          {isSaving ? 'جاري الحفظ...' : 'إضافة المهمة 🚀'}
        </ActionButton>
      </form>
    </section>
  );
}