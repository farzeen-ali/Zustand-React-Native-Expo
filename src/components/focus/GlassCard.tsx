import type { PropsWithChildren } from 'react';
import { View } from 'react-native';

type GlassCardProps = PropsWithChildren<{
  className?: string;
}>;

export function GlassCard({ children, className = '' }: GlassCardProps) {
  return (
    <View
      className={`overflow-hidden rounded-3xl border border-white/10 bg-white/70 p-4 shadow-lg dark:border-white/5 dark:bg-zinc-900/70 ${className}`}>
      {children}
    </View>
  );
}