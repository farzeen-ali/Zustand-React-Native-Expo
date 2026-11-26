import { Text, View } from 'react-native';

import { GlassCard } from '@/components/focus/GlassCard';
import { useFocusStore } from '@/store/useFocusStore';

function formatWhen(iso: string): string {
  try {
    return new Date(iso).toLocaleString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

export function SessionHistory() {
  const completedSessions = useFocusStore((state) => state.completedSessions);

  return (
    <GlassCard className="gap-3">
      <Text className="text-lg font-semibold text-zinc-900 dark:text-white">Session History</Text>
      {completedSessions.length === 0 ? (
        <Text className="text-sm text-zinc-500 dark:text-zinc-400">
          Complete a timer on Studio to log sessions — persisted automatically.
        </Text>
      ) : (
        completedSessions.slice(0, 12).map((session) => (
          <View
            key={session.id}
            className="flex-row items-center justify-between rounded-2xl bg-zinc-100 px-3 py-3 dark:bg-zinc-800">
            <View>
              <Text className="text-sm font-semibold text-zinc-900 dark:text-white">
                {session.presetLabel}
              </Text>
              <Text className="text-xs text-zinc-500 dark:text-zinc-400">
                {Math.round(session.durationSeconds / 60)} min · {formatWhen(session.completedAt)}
              </Text>
            </View>
            <Text className="text-lg">✅</Text>
          </View>
        ))
      )}
    </GlassCard>
  );
}