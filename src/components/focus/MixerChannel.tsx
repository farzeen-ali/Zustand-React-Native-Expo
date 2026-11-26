import Slider from '@react-native-community/slider';
import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { type MixerChannel, useFocusStore } from '@/store/useFocusStore';

const CHANNEL_META: Record<
  MixerChannel,
  { label: string; emoji: string; tint: string; track: string }
> = {
  rain: { label: 'Rain', emoji: '🌧️', tint: 'text-sky-600 dark:text-sky-300', track: '#0EA5E9' },
  lofi: { label: 'Lo-Fi Beats', emoji: '🎧', tint: 'text-focus-violet dark:text-violet-300', track: '#7C3AED' },
  cafe: { label: 'Café Ambience', emoji: '☕', tint: 'text-amber-700 dark:text-amber-300', track: '#F59E0B' },
};

type MixerChannelRowProps = {
  channel: MixerChannel;
};

export function MixerChannelRow({ channel }: MixerChannelRowProps) {
  const volume = useFocusStore((state) => state.mixerVolumes[channel]);
  const setMixerVolume = useFocusStore((state) => state.setMixerVolume);
  const meta = CHANNEL_META[channel];
  const barProgress = useSharedValue(volume / 100);
  const [trackWidth, setTrackWidth] = useState(0);

  useEffect(() => {
    barProgress.value = withSpring(volume / 100, { damping: 16, stiffness: 140 });
  }, [volume, barProgress]);

  const barStyle = useAnimatedStyle(() => ({
    width: Math.max(4, trackWidth * barProgress.value),
  }));

  return (
    <View className="gap-2">
      <View className="flex-row items-center justify-between">
        <Text className={`text-sm font-medium ${meta.tint}`}>
          {meta.emoji} {meta.label}
        </Text>
        <Text className="font-mono text-xs text-zinc-500 dark:text-zinc-400">{volume}%</Text>
      </View>
      <View
        className="h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800"
        onLayout={(e) => setTrackWidth(e.nativeEvent.layout.width)}>
        <Animated.View
          className="h-full rounded-full"
          style={[barStyle, { backgroundColor: meta.track }]}
        />
      </View>
      <Slider
        value={volume}
        onValueChange={(value) => setMixerVolume(channel, value)}
        minimumValue={0}
        maximumValue={100}
        step={1}
        minimumTrackTintColor={meta.track}
        maximumTrackTintColor="rgba(148,163,184,0.35)"
        thumbTintColor={meta.track}
        accessibilityLabel={`${meta.label} volume`}
      />
    </View>
  );
}