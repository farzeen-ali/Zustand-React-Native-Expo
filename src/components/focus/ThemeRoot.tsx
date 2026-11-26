import type { PropsWithChildren } from 'react';
import { View } from 'react-native';

import { useFocusStore } from '@/store/useFocusStore';

export function ThemeRoot({ children }: PropsWithChildren) {
  const theme = useFocusStore((state) => state.theme);

  return (
    <View className={`flex-1 ${theme === 'dark' ? 'dark' : ''} bg-zinc-100 dark:bg-zinc-950`}>
      {children}
    </View>
  );
}