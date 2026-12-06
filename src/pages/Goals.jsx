import { useState, useRef } from "react"
import { daysUntil } from "@/utils/helpers";

const openDialog = (d) => d.current?.showModal();
const closeDialog = (d) => d.current?.close();

const handleSubmit = ({
  e,
  setTitle,
  setDesc,
  setGoalDate
}) => {
  e.preventDefault()
  setTitle('');
  setDesc('');
  setGoalDate('');
}

const GoalDialog = ({ 
  goal, 
  dialogRef,
  isNew,
  title = '',
  setTitle = null,
  desc = '',
  setDesc = null,
  goalDate = '',
  setGoalDate = null 
}) => (
  <dialog
    ref={dialogRef}
    aria-labelledby="goal-modal-title"
    aria-describedby="goal-modal-desc"
    onClick={(e) => {
      // Click outside the box to close
      if (e.target === dialogRef.current) {
        dialogRef.current.close();
      }
    }}
  >
    {isNew ?
      (
      <form>
        <label htmlFor="formTitle">عنوان الهدف</label>
        <input type="text" id="formTitle" required aria-required="true" autoFocus placeholder="انهي واجب الرياضيات ➕" value={title} onChange={(e) => setTitle(e.target.value)}  />

        <label htmlFor="formDesc">عن الهدف</label>
        <textarea id="formDesc" placeholder="مثل..حل صفحات من 5 إلي 20" value={desc} onChange={(e) => setDesc(e.target.value)}></textarea>

        <label htmlFor="formDate">يوم انتهاء الهدف</label>
        <input type="date" id="formDate" required aria-required="true" value={goalDate} onChange={(e) => setGoalDate(e.target.value)} />

        <button type="submit" onClick={(e) => handleSubmit(e, setTitle, setDesc, setGoalDate)}>اضف الهدف</button>
      </form>
    ) : (
      <article>
        <header>
          <h2 id="goal-modal-title">{goal.title}</h2>
          <button
            type="button"
            onClick={() => closeDialog(dialogRef)}
            aria-label="اغلاق النافذه"
          >
            ✕
          </button>
        </header>

        <p id="goal-modal-desc">{goal.desc}</p>

        <dl>
          <div>
            <dt>تاريخ الانتهاء</dt>
            <dd>
              <time dateTime={goal.dateISO}>{goal.date}</time>
            </dd>
          </div>

          <div>
            <dt>تم إضافة الهدف في</dt>
            <dd>
              <time dateTime={goal.addedAtISO}>{goal.addedAt}</time>
            </dd>
          </div>

          <div>
            <dt>آخر تعديل</dt>
            <dd>
              <time dateTime={goal.updatedAtISO}>{goal.updatedAt}</time>
            </dd>
          </div>
        </dl>

        <footer>
          <button type="button">
            حققت الهدف <span aria-hidden="true">🎉</span>
          </button>
          <button type="button">
            تعديل الهدف <span aria-hidden="true">📝</span>
          </button>
        </footer>
      </article>
      )
    }
  </dialog>
)


export default function GoalsPage() {
  const [goals, setGoals] = useState([
    {
      'title': 'ذاكر استاتيكا',
      'date': '4/8/2027'
    }
  ]);

  // NEW 
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [goalDate, setGoalDate] = useState('');
  const [goal, setGoal] = useState({});
  const [isNew, setIsNew] = useState(false);
  
  const today = new Date().toLocaleDateString();

  const dialogRef = useRef(null);

  const GoalsList = () => (
    <ul>
      {goals.map(goal => (
        <li key={goal} className={goal.date === today ? `bg-red-500` : `bg-slate-500`}>
          <h3>{goal.title}</h3>
          <span>{goal.date}</span>
          <p>
            متبقي {daysUntil(goal.date)}
          </p>
          <button type="button" onClick={() => {
            setIsNew(false); 
            openDialog(dialogRef);
            setGoal(goal);
          }}>التفاصيل</button>
        </li>
      ))}
    </ul>
  )

  return (
    <main>
      <section>
        <button onClick={() => {setIsNew(true); openDialog(dialogRef)}}>هدف جديد 🎯</button>
      </section>    
      <section>
        <GoalsList />
      </section>

      <GoalDialog
        goal={goal}
        title={title}
        setTitle={setTitle}
        desc={desc}
        setDesc={setDesc}
        goalDate={goalDate}
        setGoalDate={setGoalDate}
        dialogRef={dialogRef}
        isNew={isNew}
      />
    </main>
  )
}