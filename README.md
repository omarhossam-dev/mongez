# 💜 Mongez — مُنجز

**Turn your goals into missions. Make every minute count.** 🎮✨

**Mongez (مُنجز)** is a lightweight, offline-first productivity Progressive Web App (PWA) crafted for students who want to organize their study goals, stay focused, and build consistent habits through a playful, game-inspired experience—optimized to run smoothly even on lower-end mobile devices.

**مُنجز** هو تطبيق ويب تقدمي (**PWA**) مجاني ومفتوح المصدر يعمل **دون إنترنت**، مصمم لمساعدة الطلاب على تنظيم مهامهم، وزيادة تركيزهم، وتحقيق أهدافهم بأسلوب ألعاب ممتع وسريع الاستجابة حتى على الهواتف ذات الإمكانيات المحدودة.

---

## 🌟 What's Included in v1.0

### 🗺️ Mission Path & Subtasks
- **Duolingo-inspired mission path** on the home screen with clean circular nodes and urgency cues as deadlines approach.
- **Create & manage missions (`/mission/new` & `/mission/:id`)** with character-limited titles for clean circular badges, descriptions, goal deadlines, subtasks with checkboxes, progress bars, inline editing, and safe deletion.
- **First-run onboarding (`/welcome`)** introducing how the app works in simple steps on first launch.

### ⏱️ Focus Timer & Custom Topics
- **Distraction-free focus timer (`/focus`)** with preset durations, media-style controls, and live persistence.
- **Task-linked or free focus:** attach sessions to open subtasks (accumulating focus minutes) or study a custom topic of your choice.

### 🪙 Coins, Streaks & Theme Store
- **Coin rewards:** earn **+20 coins** on mission completion and **+10 coins** per completed hour of focus.
- **Daily streak tracking** and live balances synced in the top bar.
- **Theme Store (`/store`)** to unlock and switch color themes powered by lightweight CSS variables—giving your earned coins real visual payoff.

### 📊 Stats & Daily Focus Chart
- **Stats dashboard (`/stats`)** tracking total coins, daily streak, completed missions, and total focus minutes.
- **Daily focus chart** visualizing your recent daily focus minutes cleanly in SVG.

### ⚡ Offline-First PWA & Low-End Device Care
- **Local-first storage** via **Dexie.js** and **IndexedDB**—no sign-in required, instant local reads/writes, and full offline functionality.
- **Installable PWA** via `vite-plugin-pwa` with precached app shell assets and Android/iOS install guidance.
- **Full Arabic RTL layout** with modular UI components, testable composables, and **Vitest** unit tests.

---

## 🛠️ Tech Stack

| Layer / Area | Technology |
|---|---|
| Frontend & Build | React, Vite, TypeScript |
| Routing | React Router |
| Styling & Themes | Tailwind CSS, CSS Custom Properties (Variables) |
| Animations | Framer Motion |
| Local Database | Dexie.js + IndexedDB |
| PWA & Offline | `vite-plugin-pwa` (Web App Manifest + Service Worker) |
| Testing | Vitest |
| Package Manager | pnpm |

---

## 🚀 Getting Started

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Run unit tests
pnpm test

# Build production PWA bundle and preview offline
pnpm build
pnpm preview
```

## 🎮 The Mongez Philosophy

We believe productivity doesn't have to feel boring.

Instead of looking at your tasks as an endless checklist, Mongez turns them into missions worth completing.

Every completed mission is progress.  
Every focused minute counts.  
Every small achievement takes you closer to your goals.

**Don't just plan your day. Complete it! 🚀**

---

## 🌱 Future Plans

- 🏅 Badges and milestone achievements
- 📅 Richer historical calendars and deeper analytics
- 🎨 Even more themes and customization options

---

## 🤝 Contributions

**This repository is currently closed for contributions.**

Contributions, pull requests, and major feature requests will not be accepted until the project is officially completed and released.

Thank you for your understanding!

**هذا المستودع مغلق حالياً للمساهمات.**

لن يتم قبول المساهمات أو طلبات السحب أو طلبات الميزات الكبيرة حتى اكتمال المشروع وإصداره رسمياً. شكراً لتفهمكم!

---

## 📄 License

Mongez is open-source software licensed under the [MIT License](LICENSE).

---

<p align="center">
  💜 Made with passion for students (any anyone) who want to get things done.
  <br/>
  <a href="https://mongez-app.surge.sh" target="_blank">Mongez — مُنجز</a>
  <strong>Developed by <a href="https://www.github.com/omarhossam-dev" target="_blank">Omar Hossam</a></strong>
</p>
