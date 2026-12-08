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

---

## new features

- replace goals with missions
- add missions and sub tasks inside them and track your progress
- streak page shows daily focus hours and finished missions this month

### new design

topnav: logo (right) - left: coins (onClick -> to store) - streak days
bottomnav: Home - Focus time - Calendar

what should store do?? but new themes with your gold!

* missions should be like games
* focus page should be also like a distract free page game

---

let's develop `/mission/new` page and `/mission/${id}` page we access from homepage.

`/mission/new` structure:
1. header 
2. label + input = mission title (add max length for it so it shows properly in homepage in circle) 
3. label + input = desc
4. label + input date = goal end date 
5. tasks:
  - a button to add new task
  - task title
  - task short desc
6. add mission button

also for these pages we wanna add X icon on top right to back to `/` again for UI/UX .. make sure everything is accessibility ready.

we are going to use Dexie.js ... here is the current db.ts file:

```ts
import Dexie from 'dexie';

export const db = new Dexie('AppDB');
db.version(1).stores({
  ...
})
```

we want to implement dexie code for this..

and for `/mission/${id}` page:
1. header
2. title
3. short description
4. tasks but in checkboxes so we can click and finish them
5. edit button to edit the mission
6. delete button to delete the mission

we are going to connect tasks with focus page later as from there we are going to select the task we are working on to focus on it and to finish it..

also everything should be ready for stats page later so we show progress there easily.

there should be coins system... mission done = +20 coin, focus +1 hour done = +10 coin

we are developing one by one... we are adding packages as we go to make it production ready

---
- split the UI into reusable components
- add composables
- typescript types will be in src/types