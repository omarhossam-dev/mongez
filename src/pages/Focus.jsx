import { useState } from 'react';
import { db } from '../db';
import { useEffect } from 'react';

export default function Focus() {
  const [title, setTitle] = useState('');
  const [learnt, setLearnt] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [duration, setDuration] = useState(0); // seconds for now

  const [status, setStatus] = useState('') // for errors

  const newSession = async () => {
    try {
      if (!title) return;

      const now = new Date()

      setStartTime(now.toLocaleTimeString('en-US', { hour12: true })); // 8:29:25 PM
      setDate(now.toLocaleDateString()) // "12/4/2026" or "4/12/2026"

      const id = await db.focusSessions.add({
        title,
        learnt,
        isRunning,
        date,
        startTime,
        endTime,
        duration
      })
    } catch (e) {
      setStatus(`خطأ في بدء الوقت: ${e}`)
    }
  }

  // THIS Won't WORK
  /* 
  setInterval(() => {
    if (isRunning) {
      setDuration(duration++)
    }
  }, 1000);
  */

  useEffect(() => {
    if (!isRunning) return;

    const timerId = setInterval(() => {
      setDuration((prev) => prev + 1)
    }, 1000)

    return () => clearInterval(timerId) // clean on unmount.. why? so the timer doesn't work forever!
  }, [isRunning]) // we are tracking isRunning

  return (
    <main>
      <section>
        <form>
          <input type='text' aria-label='اسم المؤقت' value={title} placeholder='رياضيات'
            onChange={(e) => setTitle(e.target.value)}
            required
            aria-required="true"
          />

          <button onClick={(e) => {
            e.preventDefault()
            setIsRunning(!isRunning);
          }}>{ isRunning ? "اوقف" : "ابدء" } الوقت</button>
        </form>
        <p>الوقت: {duration} ثانية</p>
      </section>
    </main>
  )
}