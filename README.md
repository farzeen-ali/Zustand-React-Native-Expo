# FocusFlow Pro — Zustand State Architecture Demo

FocusFlow Pro is a production-style Expo Router app that demonstrates why **Zustand** is a strong default for React Native state: **atomic selectors** avoid Context-style re-render storms, there is **no `<Provider>` boilerplate**, and **`persist` + AsyncStorage** keeps real user data across restarts while high-frequency timer ticks stay transient.

Built with **Expo SDK 58**, **Expo Router**, **NativeWind v4**, **React Native Reanimated 4**, and **Zustand 5**.

---

## Quick start

### 1. Install dependencies

From the project root:

```bash
npm install
```

If you are setting up a fresh clone, install the demo-specific packages with Expo (SDK-compatible versions):

```bash
npx expo install zustand @react-native-async-storage/async-storage nativewind react-native-reanimated react-native-safe-area-context react-native-worklets @react-native-community/slider react-native-svg
npm install --save-dev tailwindcss@3.4.17 prettier-plugin-tailwindcss@^0.5.11 babel-preset-expo
```

### 2. Run the app

```bash
npx expo start
```

**Expo Go on a physical device**

1. Install [Expo Go](https://expo.dev/go) on your phone.
2. Run `npx expo start` and scan the QR code (Android: Expo Go; iOS: Camera app).
3. Open the **Studio** tab, tap **Start** on the timer, and watch the **Render Count** pills — only **Timer** should increase each second.

### 3. Verify quality

```bash
npx expo lint
npx tsc --noEmit
```

---

## What to try in the app

| Feature | What it proves |
|--------|----------------|
| **Live multi-timers** | `remainingSeconds` updates every second; only `TimerPanel` subscribes to that field. |
| **Ambient mixer** | Each `MixerChannelRow` selects one volume key; dragging a slider re-renders that row only. |
| **Focus queue** | Add, complete, reorder, delete tasks — animated with Reanimated layout transitions. |
| **Persistence** | Tasks, sessions, theme, mixer levels, and streak survive app restarts. |
| **Analytics tab** | Same global store, different route — no React Context provider tree. |

---

## Zustand Architecture & Code Map (beginner guide)

### Where is the global store created?

**File:** `src/store/useFocusStore.ts`

This file is the single source of truth. It defines:

1. **TypeScript `FocusState`** — data that components read (tasks, timer fields, mixer volumes, theme, streak, etc.).
2. **TypeScript `FocusActions`** — functions that mutate state (`addTask`, `tickTimer`, `setMixerVolume`, …).
3. **`useFocusStore`** — the Zustand hook created with `create()`.

**Transient vs persisted state**

- **Transient (not saved to disk):** `remainingSeconds`, `isTimerRunning`, `activePresetId`, `showRenderCounts` — these change every second or are session UI flags.
- **Persisted:** `tasks`, `completedSessions`, `theme`, `mixerVolumes`, `streakCount`, `lastStreakDate`.

Timer ticking calls `tickTimer()` from `TimerEngine` so the interval logic is isolated from heavy UI trees.

---

### Which files consume Zustand? (atomic selectors)

Use **one field per selector** (or `useShallow` for small objects). **Do not** do `const { tasks, theme, ... } = useFocusStore()` on a screen root — that re-renders the whole screen on any change.

| File | What it selects | Why |
|------|-----------------|-----|
| `src/store/useFocusStore.ts` | Store definition | Creates state + actions + persist config |
| `src/components/focus/StudioHeader.tsx` | `streakCount`, `theme`, `showRenderCounts`, action fns | Header never sees timer ticks |
| `src/components/focus/TimerPanel.tsx` | `remainingSeconds`, `totalSeconds`, `isTimerRunning`, preset + timer actions | Only timer UI re-renders each second |
| `src/components/focus/TimerEngine.tsx` | `isTimerRunning` only | Runs `setInterval`; no timer digits here |
| `src/components/focus/MixerPanel.tsx` | *(none)* | Shell only; channels own their subscriptions |
| `src/components/focus/MixerChannel.tsx` | `mixerVolumes[channel]` + `setMixerVolume` | One channel per row |
| `src/components/focus/TaskQueue.tsx` | `tasks`, `addTask` | List updates when tasks change, not on timer tick |
| `src/components/focus/TaskItem.tsx` | action fns only; `task` from parent | Per-row actions without global destructuring |
| `src/components/focus/RenderCountBadge.tsx` | `showRenderCounts` | Educational render counter toggle |
| `src/components/focus/ThemeRoot.tsx` | `theme` | Applies NativeWind `dark` class |
| `src/components/app-tabs.tsx` | `theme` | Tab chrome follows stored theme |
| `src/app/analytics.tsx` | `mixerVolumes` via **`useShallow`** | Object slice without unrelated re-renders |
| `src/components/focus/AnalyticsSummary.tsx` | `streakCount`, `completedSessions`, `tasks` | Stats cards |
| `src/components/focus/SessionHistory.tsx` | `completedSessions` | History list |

**Screens**

- `src/app/index.tsx` — Studio layout; **does not** subscribe to the store (children do).
- `src/app/analytics.tsx` — Stats/history; uses `useShallow` for mixer snapshot.

---

### How persistence works (AsyncStorage)

In `src/store/useFocusStore.ts`, the store is wrapped with Zustand’s **`persist`** middleware:

```ts
persist(
  (set, get) => ({ /* state + actions */ }),
  {
    name: 'focusflow-pro-storage',
    storage: createJSONStorage(() => AsyncStorage),
    partialize: (state) => ({
      tasks: state.tasks,
      completedSessions: state.completedSessions,
      theme: state.theme,
      mixerVolumes: state.mixerVolumes,
      streakCount: state.streakCount,
      lastStreakDate: state.lastStreakDate,
    }),
  },
)
```

**What this means line by line**

- `name: 'focusflow-pro-storage'` — AsyncStorage key namespace.
- `createJSONStorage(() => AsyncStorage)` — React Native persistence backend (replaces `localStorage`).
- **`partialize`** — only the listed fields are serialized. Timer countdown values are **excluded**, so you never persist a stale mid-session clock by accident.

After you add a task on Studio, kill the app and reopen — the task list is restored from AsyncStorage automatically.

---

## Project layout (FocusFlow)

```
src/
  app/
    _layout.tsx          # Global CSS, ThemeRoot, tabs
    index.tsx            # Studio screen
    analytics.tsx        # Stats & history screen
  store/
    useFocusStore.ts     # Zustand store + persist
  components/focus/      # Studio UI modules
  hooks/
    use-render-count.ts  # Render-count badge helper
```

---

## Why Zustand vs Context or Redux here?

- **vs Context:** Timer ticks update one primitive in the store; only components that select `remainingSeconds` re-render. Context would force consumers to split many providers or memoize aggressively.
- **vs Redux Toolkit:** No slices, actions files, or store wiring — `useFocusStore.getState().tickTimer()` is enough for the timer engine interval.
- **No Provider:** Import `useFocusStore` in any route or component; Expo Router tabs stay in sync automatically.

---

## Learn more

- [Expo documentation](https://docs.expo.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [Zustand](https://zustand.docs.pmnd.rs/)
- [NativeWind](https://www.nativewind.dev/)