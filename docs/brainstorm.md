# Mongez

what can I do?

- Focus time (timer to track focusing hours) - `/focus`
- Daily schedule `/schedule`
- Goals `/goals`
- Mutliple choices or writing questions - `/questions` *add all grade 12 english vocabs pls :)*
- Photos / Written notes `/notes`

---

**All features work offline using Dexie.js no internet needed**

## focus

- db: 
  - title
  - duration - *minutes*
  - startTime
  - endTime
  - date
  - isRunning

* Clean distract free page in green and yellow colors, good for eyes
* Title input 
* Start button *@click* change icon to Stop + add a new row in the DB
* Finish button 
* The user can write description after clicking Finish (اكتب ما انجزته) and then he clicks finish again to save that in DB 
* There is a button to show history of daily focus time on homepage.

## goals

- db:
  - title
  - descrtipion
  - finished
  - tasks (title, finished)
  - addedAt
  - updatedAt
  - endDate

* user adds a new goal from `/goals` page..
* he can add tasks inside that goal (optional) and track them