import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type MixerChannel = 'rain' | 'lofi' | 'cafe';

export type FocusTask = {
  id: string;
  title: string;
  completed: boolean;
  sortOrder: number;
};

export type TimerPresetId = 'deep-work' | 'code-sprint' | 'quick-break';

export type CompletedSession = {
  id: string;
  presetId: TimerPresetId;
  presetLabel: string;
  durationSeconds: number;
  completedAt: string;
};

export const TIMER_PRESETS: Record<
  TimerPresetId,
  { label: string; durationSeconds: number; accent: string }
> = {
  'deep-work': { label: 'Deep Work', durationSeconds: 25 * 60, accent: '#7C3AED' },
  'code-sprint': { label: 'Code Sprint', durationSeconds: 45 * 60, accent: '#06B6D4' },
  'quick-break': { label: 'Quick Break', durationSeconds: 5 * 60, accent: '#10B981' },
};

export type MixerVolumes = Record<MixerChannel, number>;

export type ThemeMode = 'light' | 'dark';

type FocusState = {
  tasks: FocusTask[];
  completedSessions: CompletedSession[];
  theme: ThemeMode;
  mixerVolumes: MixerVolumes;
  streakCount: number;
  lastStreakDate: string | null;
  activePresetId: TimerPresetId;
  remainingSeconds: number;
  totalSeconds: number;
  isTimerRunning: boolean;
  showRenderCounts: boolean;
};

type FocusActions = {
  addTask: (title: string) => void;
  toggleTask: (id: string) => void;
  removeTask: (id: string) => void;
  moveTask: (id: string, direction: 'up' | 'down') => void;
  setMixerVolume: (channel: MixerChannel, volume: number) => void;
  toggleTheme: () => void;
  toggleRenderCounts: () => void;
  selectPreset: (presetId: TimerPresetId) => void;
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  tickTimer: () => void;
};

export type FocusStore = FocusState & FocusActions;

const defaultMixerVolumes: MixerVolumes = { rain: 40, lofi: 55, cafe: 30 };

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function updateStreak(lastStreakDate: string | null, streakCount: number) {
  const today = todayKey();
  if (lastStreakDate === today) {
    return { streakCount, lastStreakDate: today };
  }
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = yesterday.toISOString().slice(0, 10);
  if (lastStreakDate === yesterdayKey) {
    return { streakCount: streakCount + 1, lastStreakDate: today };
  }
  return { streakCount: 1, lastStreakDate: today };
}

export const useFocusStore = create<FocusStore>()(
  persist(
    (set, get) => ({
      tasks: [
        { id: '1', title: 'Ship Zustand demo PR', completed: false, sortOrder: 0 },
        { id: '2', title: 'Review atomic selectors', completed: false, sortOrder: 1 },
      ],
      completedSessions: [],
      theme: 'dark',
      mixerVolumes: defaultMixerVolumes,
      streakCount: 0,
      lastStreakDate: null,
      activePresetId: 'deep-work',
      remainingSeconds: TIMER_PRESETS['deep-work'].durationSeconds,
      totalSeconds: TIMER_PRESETS['deep-work'].durationSeconds,
      isTimerRunning: false,
      showRenderCounts: true,

      addTask: (title) => {
        const trimmed = title.trim();
        if (!trimmed) return;
        set((state) => {
          const sortOrder =
            state.tasks.length === 0 ? 0 : Math.max(...state.tasks.map((t) => t.sortOrder)) + 1;
          return {
            tasks: [
              ...state.tasks,
              { id: `${Date.now()}`, title: trimmed, completed: false, sortOrder },
            ],
          };
        });
      },

      toggleTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
        })),

      removeTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== id),
        })),

      moveTask: (id, direction) =>
        set((state) => {
          const sorted = [...state.tasks].sort((a, b) => a.sortOrder - b.sortOrder);
          const index = sorted.findIndex((t) => t.id === id);
          if (index === -1) return state;
          const targetIndex = direction === 'up' ? index - 1 : index + 1;
          if (targetIndex < 0 || targetIndex >= sorted.length) return state;
          const reordered = [...sorted];
          [reordered[index], reordered[targetIndex]] = [reordered[targetIndex], reordered[index]];
          return {
            tasks: reordered.map((task, i) => ({ ...task, sortOrder: i })),
          };
        }),

      setMixerVolume: (channel, volume) =>
        set((state) => ({
          mixerVolumes: {
            ...state.mixerVolumes,
            [channel]: Math.max(0, Math.min(100, Math.round(volume))),
          },
        })),

      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === 'dark' ? 'light' : 'dark',
        })),

      toggleRenderCounts: () =>
        set((state) => ({
          showRenderCounts: !state.showRenderCounts,
        })),

      selectPreset: (presetId) => {
        const preset = TIMER_PRESETS[presetId];
        set({
          activePresetId: presetId,
          remainingSeconds: preset.durationSeconds,
          totalSeconds: preset.durationSeconds,
          isTimerRunning: false,
        });
      },

      startTimer: () => set({ isTimerRunning: true }),

      pauseTimer: () => set({ isTimerRunning: false }),

      resetTimer: () => {
        const { activePresetId } = get();
        const preset = TIMER_PRESETS[activePresetId];
        set({
          remainingSeconds: preset.durationSeconds,
          totalSeconds: preset.durationSeconds,
          isTimerRunning: false,
        });
      },

      tickTimer: () => {
        const { isTimerRunning, remainingSeconds, activePresetId } = get();
        if (!isTimerRunning) return;

        if (remainingSeconds <= 1) {
          const preset = TIMER_PRESETS[activePresetId];
          const session: CompletedSession = {
            id: `${Date.now()}`,
            presetId: activePresetId,
            presetLabel: preset.label,
            durationSeconds: preset.durationSeconds,
            completedAt: new Date().toISOString(),
          };
          const streak = updateStreak(get().lastStreakDate, get().streakCount);
          set((state) => ({
            remainingSeconds: 0,
            isTimerRunning: false,
            completedSessions: [session, ...state.completedSessions].slice(0, 50),
            streakCount: streak.streakCount,
            lastStreakDate: streak.lastStreakDate,
          }));
          return;
        }

        set({ remainingSeconds: remainingSeconds - 1 });
      },
    }),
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
  ),
);