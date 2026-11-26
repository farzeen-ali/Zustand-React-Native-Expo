import { ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useShallow } from 'zustand/react/shallow';

import { AnalyticsSummary } from '@/components/focus/AnalyticsSummary';
import { GlassCard } from '@/components/focus/GlassCard';
import { SessionHistory } from '@/components/focus/SessionHistory';
import { BottomTabInset } from '@/constants/theme';
import { useFocusStore } from '@/store/useFocusStore';

export default function AnalyticsScreen() {
  const insets = useSafeAreaInsets();
  const mixerVolumes = useFocusStore(useShallow((state) => state.mixerVolumes));

  return (
    <ScrollView
      className="flex-1"
      contentContainerStyle={{
        paddingTop: insets.top + 12,
        paddingBottom: BottomTabInset + insets.bottom + 24,
        paddingHorizontal: 16,
        gap: 16,
      }}
      showsVerticalScrollIndicator={false}>
      <AnalyticsSummary />
      <SessionHistory />
      <GlassCard className="gap-3">
        <View>
          <Text className="text-lg font-semibold text-zinc-900 dark:text-white">Saved Mixer Levels</Text>
          <Text className="text-xs text-zinc-500 dark:text-zinc-400">
            Same Zustand store, different tab — no Provider required.
          </Text>
        </View>
        {(['rain', 'lofi', 'cafe'] as const).map((key) => (
          <View
            key={key}
            className="flex-row items-center justify-between rounded-2xl bg-zinc-100 px-3 py-2 dark:bg-zinc-800">
            <Text className="text-sm capitalize text-zinc-800 dark:text-zinc-200">{key}</Text>
            <Text className="font-mono text-sm text-zinc-600 dark:text-zinc-300">
              {mixerVolumes[key]}%
            </Text>
          </View>
        ))}
      </GlassCard>
    </ScrollView>
  );
}