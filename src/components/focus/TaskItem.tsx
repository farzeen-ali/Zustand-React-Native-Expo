import { Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInUp, FadeOutRight, Layout } from 'react-native-reanimated';

import type { FocusTask } from '@/store/useFocusStore';
import { useFocusStore } from '@/store/useFocusStore';

type TaskItemProps = {
  task: FocusTask;
  isFirst: boolean;
  isLast: boolean;
};

export function TaskItem({ task, isFirst, isLast }: TaskItemProps) {
  const toggleTask = useFocusStore((state) => state.toggleTask);
  const removeTask = useFocusStore((state) => state.removeTask);
  const moveTask = useFocusStore((state) => state.moveTask);

  return (
    <Animated.View
      entering={FadeInUp.springify().damping(16)}
      exiting={FadeOutRight.duration(200)}
      layout={Layout.springify()}>
      <View className="flex-row items-center gap-2 rounded-2xl bg-zinc-100/90 px-3 py-3 dark:bg-zinc-800/90">
        <TouchableOpacity
          onPress={() => toggleTask(task.id)}
          className={`h-6 w-6 items-center justify-center rounded-full border-2 ${task.completed ? 'border-focus-emerald bg-focus-emerald' : 'border-zinc-400 dark:border-zinc-500'}`}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: task.completed }}>
          {task.completed ? <Text className="text-xs text-white">✓</Text> : null}
        </TouchableOpacity>

        <Text
          className={`flex-1 text-sm ${task.completed ? 'text-zinc-400 line-through dark:text-zinc-500' : 'text-zinc-900 dark:text-zinc-100'}`}>
          {task.title}
        </Text>

        <View className="flex-row gap-1">
          <TouchableOpacity
            disabled={isFirst}
            onPress={() => moveTask(task.id, 'up')}
            className="rounded-xl bg-white px-2 py-1 dark:bg-zinc-700"
            accessibilityLabel="Move task up">
            <Text className="text-xs text-zinc-700 dark:text-zinc-200">↑</Text>
          </TouchableOpacity>
          <TouchableOpacity
            disabled={isLast}
            onPress={() => moveTask(task.id, 'down')}
            className="rounded-xl bg-white px-2 py-1 dark:bg-zinc-700"
            accessibilityLabel="Move task down">
            <Text className="text-xs text-zinc-700 dark:text-zinc-200">↓</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => removeTask(task.id)}
            className="rounded-xl bg-red-500/10 px-2 py-1"
            accessibilityLabel="Remove task">
            <Text className="text-xs text-red-600 dark:text-red-300">✕</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );
}