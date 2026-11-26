import { Text, View } from 'react-native';

import { useRenderCount } from '@/hooks/use-render-count';
import { useFocusStore } from '@/store/useFocusStore';

type RenderCountBadgeProps = {
  zone: string;
};

export function RenderCountBadge({ zone }: RenderCountBadgeProps) {
  const showRenderCounts = useFocusStore((state) => state.showRenderCounts);
  const renderCount = useRenderCount();

  if (!showRenderCounts) {
    return null;
  }

  return (
    <View className="rounded-full bg-focus-violet/15 px-2.5 py-1 dark:bg-focus-violet/25">
      <Text className="font-mono text-[10px] text-focus-violet dark:text-violet-300">
        {zone} · {renderCount} render{renderCount === 1 ? '' : 's'}
      </Text>
    </View>
  );
}