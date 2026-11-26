import { Text, TouchableOpacity, View } from 'react-native';

import { GlassCard } from '@/components/focus/GlassCard';
import { RenderCountBadge } from '@/components/focus/RenderCountBadge';
import { useFocusStore } from '@/store/useFocusStore';

export function StudioHeader() {
  const streakCount = useFocusStore((state) => state.streakCount);
  const theme = useFocusStore((state) => state.theme);
  const toggleTheme = useFocusStore((state) => state.toggleTheme);
  const toggleRenderCounts = useFocusStore((state) => state.toggleRenderCounts);
  const showRenderCounts = useFocusStore((state) => state.showRenderCounts);

  return (
    <GlassCard className="gap-3">
      <View className="flex-row items-start justify-between">
        <View className="flex-1 gap-1 pr-3">
          <Text className="text-2xl font-bold text-zinc-900 dark:text-white">FocusFlow Pro</Text>
          <Text className="text-sm text-zinc-500 dark:text-zinc-400">
            Zustand studio · atomic selectors · zero provider noise
          </Text>
        </View>
        <RenderCountBadge zone="Header" />
      </View>

      <View className="flex-row flex-wrap items-center gap-2">
        <View className="rounded-2xl bg-focus-emerald/15 px-3 py-2 dark:bg-focus-emerald/20">
          <Text className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            🔥 {streakCount} day streak
          </Text>
        </View>
        <TouchableOpacity
          onPress={toggleTheme}
          className="rounded-2xl bg-zinc-200/80 px-3 py-2 dark:bg-zinc-800/80"
          accessibilityRole="button"
          accessibilityLabel="Toggle theme">
          <Text className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
            {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={toggleRenderCounts}
          className="rounded-2xl bg-focus-violet/15 px-3 py-2 dark:bg-focus-violet/25"
          accessibilityRole="button"
          accessibilityLabel="Toggle render counters">
          <Text className="text-xs font-semibold text-focus-violet dark:text-violet-300">
            {showRenderCounts ? 'Hide' : 'Show'} renders
          </Text>
        </TouchableOpacity>
      </View>
    </GlassCard>
  );
}