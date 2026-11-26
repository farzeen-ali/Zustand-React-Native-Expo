import { Text, TouchableOpacity, View } from 'react-native';

import { CircularTimerProgress } from '@/components/focus/CircularTimerProgress';
import { GlassCard } from '@/components/focus/GlassCard';
import { RenderCountBadge } from '@/components/focus/RenderCountBadge';
import { TIMER_PRESETS, type TimerPresetId, useFocusStore } from '@/store/useFocusStore';

function formatTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function PresetChip({
  presetId,
  isActive,
  onSelect,
}: {
  presetId: TimerPresetId;
  isActive: boolean;
  onSelect: (id: TimerPresetId) => void;
}) {
  const preset = TIMER_PRESETS[presetId];
  return (
    <TouchableOpacity
      onPress={() => onSelect(presetId)}
      className={`rounded-2xl px-3 py-2 ${isActive ? 'bg-zinc-900 dark:bg-white' : 'bg-zinc-100 dark:bg-zinc-800'}`}
      accessibilityRole="button"
      accessibilityState={{ selected: isActive }}>
      <Text
        className={`text-xs font-semibold ${isActive ? 'text-white dark:text-zinc-900' : 'text-zinc-700 dark:text-zinc-300'}`}>
        {preset.label}
      </Text>
    </TouchableOpacity>
  );
}

export function TimerPanel() {
  const activePresetId = useFocusStore((state) => state.activePresetId);
  const remainingSeconds = useFocusStore((state) => state.remainingSeconds);
  const totalSeconds = useFocusStore((state) => state.totalSeconds);
  const isTimerRunning = useFocusStore((state) => state.isTimerRunning);
  const selectPreset = useFocusStore((state) => state.selectPreset);
  const startTimer = useFocusStore((state) => state.startTimer);
  const pauseTimer = useFocusStore((state) => state.pauseTimer);
  const resetTimer = useFocusStore((state) => state.resetTimer);

  const preset = TIMER_PRESETS[activePresetId];
  const progress = totalSeconds > 0 ? remainingSeconds / totalSeconds : 0;

  return (
    <GlassCard className="items-center gap-4">
      <View className="w-full flex-row items-center justify-between">
        <Text className="text-lg font-semibold text-zinc-900 dark:text-white">Live Timer</Text>
        <RenderCountBadge zone="Timer" />
      </View>

      <View className="relative items-center justify-center">
        <CircularTimerProgress progress={progress} accent={preset.accent} />
        <View className="absolute items-center">
          <Text className="font-mono text-4xl font-bold text-zinc-900 dark:text-white">
            {formatTime(remainingSeconds)}
          </Text>
          <Text className="text-sm text-zinc-500 dark:text-zinc-400">{preset.label}</Text>
        </View>
      </View>

      <View className="flex-row flex-wrap justify-center gap-2">
        {(Object.keys(TIMER_PRESETS) as TimerPresetId[]).map((id) => (
          <PresetChip
            key={id}
            presetId={id}
            isActive={id === activePresetId}
            onSelect={selectPreset}
          />
        ))}
      </View>

      <View className="flex-row gap-3">
        <TouchableOpacity
          onPress={isTimerRunning ? pauseTimer : startTimer}
          className="rounded-2xl bg-focus-violet px-6 py-3"
          accessibilityRole="button">
          <Text className="font-semibold text-white">{isTimerRunning ? 'Pause' : 'Start'}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={resetTimer}
          className="rounded-2xl bg-zinc-200 px-6 py-3 dark:bg-zinc-800"
          accessibilityRole="button">
          <Text className="font-semibold text-zinc-800 dark:text-zinc-200">Reset</Text>
        </TouchableOpacity>
      </View>

      {isTimerRunning ? (
        <Text className="text-center text-xs text-zinc-500 dark:text-zinc-400">
          Ticking every second — only this card&apos;s render count should climb.
        </Text>
      ) : null}
    </GlassCard>
  );
}