import { useEffect, useState, type SyntheticEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  X,
  Pencil,
  Trash2,
  CheckCircle2,
  Calendar,
  Timer,
  Coins,
  Save,
} from 'lucide-react';
import { db } from '../db/db';
import TextInput from '../components/ui/TextInput';
import ActionButton from '../components/ui/ActionButton';
import { calculateRemainingDays } from '../composables/useMissionHelpers';
import {
  completeMissionManually,
  deleteMissionAndSubtasks,
  toggleSubTaskCompletion,
  updateMissionDetails,
} from '../composables/useMissionDetails';

const MAX_MISSION_TITLE_LENGTH = 36;

export default function MissionDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const missionId = Number(id);
  const isValidId = Number.isInteger(missionId) && missionId > 0;

  const mission = useLiveQuery(
    () => (isValidId ? db.missions.get(missionId) : undefined),
    [missionId, isValidId]
  );

  const tasks = useLiveQuery(
    () =>
      isValidId
        ? db.tasks.where('missionId').equals(missionId).toArray()
        : Promise.resolve([]),
    [missionId, isValidId]
  );

  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editDeadline, setEditDeadline] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (mission) {
      setEditTitle(mission.title);
      setEditDescription(mission.description);
      setEditDeadline(mission.deadline);
    }
  }, [mission]);

  if (!isValidId) {
    return (
      <section className="max-w-xl mx-auto text-center py-12 space-y-4">
        <p className="text-lg font-black text-slate-800">رابط المهمة غير صحيح</p>
        <Link
          to="/"
          className="inline-flex items-center justify-center px-5 py-2.5 rounded-2xl bg-[var(--color-primary)] text-white font-extrabold"
        >
          العودة للرئيسية
        </Link>
      </section>
    );
  }

  if (mission === undefined || tasks === undefined) {
    return (
      <section aria-busy="true" className="max-w-xl mx-auto py-12 text-center">
        <p className="text-sm font-extrabold text-slate-500">جاري تحميل المهمة... ⏳</p>
      </section>
    );
  }

  if (!mission) {
    return (
      <section className="max-w-xl mx-auto text-center py-12 space-y-4">
        <p className="text-lg font-black text-slate-800">المهمة غير موجودة</p>
        <Link
          to="/"
          className="inline-flex items-center justify-center px-5 py-2.5 rounded-2xl bg-[var(--color-primary)] text-white font-extrabold"
        >
          العودة للرئيسية
        </Link>
      </section>
    );
  }

  const remainingDays = calculateRemainingDays(mission.deadline);
  const completedCount = tasks.filter((t) => t.completed).length;
  const progressPercent =
    tasks.length > 0
      ? Math.round((completedCount / tasks.length) * 100)
      : mission.finished
        ? 100
        : 0;

  const handleToggleTask = async (taskId: number, checked: boolean) => {
    setErrorMsg('');
    const wasRewarded = mission.rewardClaimed;
    await toggleSubTaskCompletion(missionId, taskId, checked);
    if (!wasRewarded && checked) {
      const updated = await db.missions.get(missionId);
      if (updated?.rewardClaimed) {
        setFeedback('مبروك! أنهيت المهمة وحصلت على +20 عملة 🎉');
      }
    }
  };

  const handleFinishMission = async () => {
    setErrorMsg('');
    const wasRewarded = mission.rewardClaimed;
    await completeMissionManually(missionId);
    if (!wasRewarded) {
      setFeedback('مبروك! أنهيت المهمة وحصلت على +20 عملة 🎉');
    }
  };

  const handleSaveEdit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      await updateMissionDetails(missionId, {
        title: editTitle,
        description: editDescription,
        deadline: editDeadline,
      });
      setIsEditing(false);
      setFeedback('تم تحديث بيانات المهمة ✅');
    } catch {
      setErrorMsg('اكتب عنواناً صالحاً للمهمة أولاً.');
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      return;
    }
    await deleteMissionAndSubtasks(missionId);
    navigate('/');
  };

  return (
    <section
      aria-labelledby="mission-detail-heading"
      className="w-full max-w-xl mx-auto pb-10 space-y-5"
    >
      {/* الهيدر مع زر X أعلى اليمين */}
      <header className="flex items-center justify-between bg-[var(--color-surface)] border-2 border-[var(--color-border)] border-b-4 rounded-3xl p-4 shadow-xs">
        <div className="flex items-center gap-2.5">
          <span className="text-xl" aria-hidden="true">
            {mission.finished ? '🏆' : '🎯'}
          </span>
          <h1
            id="mission-detail-heading"
            className="text-lg sm:text-xl font-black text-slate-800"
          >
            تفاصيل المهمة
          </h1>
        </div>

        <Link
          to="/"
          aria-label="العودة إلى الصفحة الرئيسية"
          className="w-11 h-11 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 border-2 border-slate-200 border-b-4 active:translate-y-0.5 active:border-b-2 flex items-center justify-center transition-all"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </Link>
      </header>

      {feedback && (
        <div
          role="status"
          className="p-3.5 rounded-2xl bg-[var(--color-success-light)] border-2 border-[var(--color-success)] text-[var(--color-success-dark)] text-sm font-extrabold flex items-center gap-2"
        >
          <Coins className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span>{feedback}</span>
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="p-3.5 rounded-2xl bg-[var(--color-danger-light)] border-2 border-[var(--color-danger)] text-[var(--color-danger-dark)] text-sm font-extrabold"
        >
          {errorMsg}
        </div>
      )}

      {/* بطاقة بيانات المهمة أو وضع التعديل */}
      <div className="bg-[var(--color-surface)] border-2 border-[var(--color-border)] rounded-3xl p-4 sm:p-6 shadow-xs space-y-4">
        {isEditing ? (
          <form onSubmit={handleSaveEdit} className="space-y-4">
            <TextInput
              id="edit-mission-title"
              label="عنوان المهمة"
              type="text"
              maxLength={MAX_MISSION_TITLE_LENGTH}
              counterText={`${editTitle.length}/${MAX_MISSION_TITLE_LENGTH}`}
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              required
            />

            <div>
              <label
                htmlFor="edit-mission-desc"
                className="block text-sm font-extrabold text-slate-800 mb-1.5"
              >
                وصف مختصر
              </label>
              <textarea
                id="edit-mission-desc"
                rows={3}
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-slate-50 border-2 border-[var(--color-border)] focus:bg-white focus:border-[var(--color-primary)] focus:outline-none text-slate-800 font-semibold text-sm resize-none"
              />
            </div>

            <TextInput
              id="edit-mission-deadline"
              label="تاريخ نهاية الهدف"
              type="date"
              value={editDeadline}
              onChange={(e) => setEditDeadline(e.target.value)}
              required
            />

            <div className="flex items-center gap-2.5 pt-1">
              <ActionButton type="submit" variant="primary" className="flex-1 py-2.5 px-4 text-sm">
                <Save className="w-4 h-4" aria-hidden="true" />
                <span>حفظ التعديلات</span>
              </ActionButton>
              <ActionButton
                type="button"
                variant="ghost"
                onClick={() => setIsEditing(false)}
                className="py-2.5 px-4 text-sm"
              >
                إلغاء
              </ActionButton>
            </div>
          </form>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`text-xs font-black px-3 py-1 rounded-full ${
                  mission.finished
                    ? 'bg-[var(--color-success-light)] text-[var(--color-success-dark)]'
                    : remainingDays < 5
                      ? 'bg-[var(--color-danger-light)] text-[var(--color-danger-dark)]'
                      : 'bg-[var(--color-primary-light)] text-[var(--color-primary-dark)]'
                }`}
              >
                {mission.finished
                  ? 'مكتملة (+20 عملة) ✓'
                  : remainingDays === 0
                    ? 'اليوم! 🔥'
                    : `متبقي ${remainingDays} أيام`}
              </span>

              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500">
                <Calendar className="w-4 h-4 text-[var(--color-primary)]" aria-hidden="true" />
                <span>الهدف: {mission.deadline}</span>
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              {mission.title}
            </h2>

            <p className="text-sm font-semibold text-slate-600 leading-relaxed">
              {mission.description || 'لا يوجد وصف مختصر لهذه المهمة.'}
            </p>

            {/* شريط التقدم */}
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-xs font-extrabold text-slate-600">
                <span>نسبة الإنجاز</span>
                <span dir="ltr">{progressPercent}%</span>
              </div>
              <div
                role="progressbar"
                aria-valuenow={progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="نسبة إنجاز المهمة"
                className="w-full h-3 rounded-full bg-slate-100 overflow-hidden"
              >
                <div
                  className="h-full bg-[var(--color-success)] transition-all duration-200"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* أزرار التعديل والحذف وإتمام المهمة */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t-2 border-slate-100">
              {!mission.finished && (
                <ActionButton
                  type="button"
                  variant="accent"
                  onClick={handleFinishMission}
                  className="py-2 px-3.5 text-xs sm:text-sm"
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>إتمام المهمة (+20)</span>
                </ActionButton>
              )}

              <ActionButton
                type="button"
                variant="ghost"
                onClick={() => setIsEditing(true)}
                className="py-2 px-3.5 text-xs sm:text-sm"
              >
                <Pencil className="w-4 h-4" aria-hidden="true" />
                <span>تعديل</span>
              </ActionButton>

              <ActionButton
                type="button"
                variant="danger"
                onClick={handleDelete}
                aria-label={
                  confirmDelete ? 'تأكيد حذف المهمة نهائياً' : 'حذف المهمة'
                }
                className="py-2 px-3.5 text-xs sm:text-sm mr-auto"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
                <span>{confirmDelete ? 'تأكيد الحذف؟' : 'حذف'}</span>
              </ActionButton>
            </div>
          </>
        )}
      </div>

      {/* قائمة المهام الفرعية */}
      <div className="bg-[var(--color-surface)] border-2 border-[var(--color-border)] rounded-3xl p-4 sm:p-6 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-black text-slate-800">
            الخطوات الفرعية ({completedCount}/{tasks.length})
          </h2>
        </div>

        {tasks.length === 0 ? (
          <p className="text-xs sm:text-sm font-bold text-slate-400 py-4 text-center">
            لا توجد خطوات فرعية مضافة لهذه المهمة.
          </p>
        ) : (
          <ul className="space-y-2.5">
            {tasks.map((task) => {
              const taskCheckboxId = `task-check-${task.id}`;
              return (
                <li
                  key={task.id}
                  className="flex items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 border-2 border-[var(--color-border)]"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <input
                      id={taskCheckboxId}
                      type="checkbox"
                      checked={task.completed}
                      onChange={(e) => {
                        if (task.id) {
                          void handleToggleTask(task.id, e.target.checked);
                        }
                      }}
                      className="mt-1 w-5 h-5 rounded-md accent-[var(--color-success)] cursor-pointer shrink-0"
                    />
                    <label
                      htmlFor={taskCheckboxId}
                      className="min-w-0 cursor-pointer select-none"
                    >
                      <span
                        className={`block text-sm font-extrabold ${
                          task.completed
                            ? 'line-through text-slate-400'
                            : 'text-slate-800'
                        }`}
                      >
                        {task.title}
                      </span>
                      {task.shortDesc && (
                        <span className="block text-xs font-semibold text-slate-500 mt-0.5">
                          {task.shortDesc}
                        </span>
                      )}
                    </label>
                  </div>

                  {task.id && !task.completed && (
                    <Link
                      to={`/focus?missionId=${missionId}&taskId=${task.id}`}
                      aria-label={`التركيز على مهمة ${task.title}`}
                      className="shrink-0 px-3 py-1.5 rounded-xl bg-[var(--color-primary-light)] text-[var(--color-primary-dark)] text-xs font-extrabold flex items-center gap-1 hover:brightness-95 transition"
                    >
                      <Timer className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>تركيز</span>
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}