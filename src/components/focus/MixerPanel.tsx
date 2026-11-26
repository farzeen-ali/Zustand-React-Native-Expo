import { Text, View } from 'react-native';

import { GlassCard } from '@/components/focus/GlassCard';
import { MixerChannelRow } from '@/components/focus/MixerChannel';
import { RenderCountBadge } from '@/components/focus/RenderCountBadge';
import type { MixerChannel } from '@/store/useFocusStore';

const CHANNELS: MixerChannel[] = ['rain', 'lofi', 'cafe'];

export function MixerPanel() {
  return (
    <GlassCard className="gap-4">
      <View className="flex-row items-center justify-between">
        <View className="gap-1">
          <Text className="text-lg font-semibold text-zinc-900 dark:text-white">Ambient Mixer</Text>
          <Text className="text-xs text-zinc-500 dark:text-zinc-400">
            Drag a slider — only that channel row updates.
          </Text>
        </View>
        <RenderCountBadge zone="Mixer" />
      </View>
      {CHANNELS.map((channel) => (
        <MixerChannelRow key={channel} channel={channel} />
      ))}
    </GlassCard>
  );
}