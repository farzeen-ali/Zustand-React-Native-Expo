import { Text, View } from 'react-native';

import { GlassCard } from '@/components/focus/GlassCard';
import { RenderCountBadge } from '@/components/focus/RenderCountBadge';
import { useFocusStore } from '@/store/useFocusStore';

export function AnalyticsSummary() {
  const streakCount = useFocusStore((state) => state.streakCount);
  const completedSessions = useFocusStore((state) => state.completedSessions);
  const tasks = useFocusStore((state) => state.tasks);

  const completedTasks = tasks.filter((t) => t.completed).length;
  const totalFocusMinutes = completedSessions.reduce((sum, s) => sum + s.durationSeconds, 0) / 60;

  return (
    <GlassCard className="gap-4">
      <View className="flex-row items-center justify-between">
        <Text className="text-lg font-semibold text-zinc-900 dark:text-white">Your Stats</Text>
        <RenderCountBadge zone="Analytics" />
      </View>
      <View className="flex-row flex-wrap gap-3">
        <StatPill label="Streak" value={`${streakCount} days`} />
        <StatPill label="Sessions" value={`${completedSessions.length}`} />
        <StatPill label="Tasks done" value={`${completedTasks}`} />
        <StatPill label="Focus min" value={`${Math.round(totalFocusMinutes)}`} />
      </View>
    </GlassCard>
  );
}

function StatPill({ label, value }: { label: string; value: string }) {
  return (
    <View className="min-w-[46%] flex-1 rounded-2xl bg-zinc-200/70 px-4 py-3 dark:bg-zinc-800/70">
      <Text className="text-xs uppercase tracking-wide text-zinc-500 dark:text-zinc-400">{label}</Text>
      <Text className="mt-1 text-lg font-bold text-zinc-900 dark:text-white">{value}</Text>
    </View>
  );
}