import { ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MixerPanel } from '@/components/focus/MixerPanel';
import { StudioHeader } from '@/components/focus/StudioHeader';
import { TaskQueue } from '@/components/focus/TaskQueue';
import { TimerEngine } from '@/components/focus/TimerEngine';
import { TimerPanel } from '@/components/focus/TimerPanel';
import { BottomTabInset } from '@/constants/theme';

export default function StudioScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1">
      <TimerEngine />
      <ScrollView
        className="flex-1"
        contentContainerStyle={{
          paddingTop: insets.top + 12,
          paddingBottom: BottomTabInset + insets.bottom + 24,
          paddingHorizontal: 16,
          gap: 16,
        }}
        showsVerticalScrollIndicator={false}>
        <StudioHeader />
        <TimerPanel />
        <MixerPanel />
        <TaskQueue />
        <View className="rounded-2xl border border-dashed border-zinc-300 px-4 py-3 dark:border-zinc-700">
          <Text className="text-center text-xs text-zinc-500 dark:text-zinc-400">
            Tip: Start a timer and watch render badges — Header, Mixer, and Tasks should stay at 1
            while Timer climbs.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}