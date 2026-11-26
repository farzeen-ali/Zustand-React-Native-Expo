import { useState } from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';

import { GlassCard } from '@/components/focus/GlassCard';
import { RenderCountBadge } from '@/components/focus/RenderCountBadge';
import { TaskItem } from '@/components/focus/TaskItem';
import { useFocusStore } from '@/store/useFocusStore';

export function TaskQueue() {
  const tasks = useFocusStore((state) => state.tasks);
  const addTask = useFocusStore((state) => state.addTask);
  const [draft, setDraft] = useState('');

  const sortedTasks = [...tasks].sort((a, b) => a.sortOrder - b.sortOrder);

  const handleAdd = () => {
    addTask(draft);
    setDraft('');
  };

  return (
    <GlassCard className="gap-4">
      <View className="flex-row items-center justify-between">
        <View className="gap-1">
          <Text className="text-lg font-semibold text-zinc-900 dark:text-white">Focus Queue</Text>
          <Text className="text-xs text-zinc-500 dark:text-zinc-400">
            Persisted via Zustand + AsyncStorage
          </Text>
        </View>
        <RenderCountBadge zone="Tasks" />
      </View>

      <View className="flex-row gap-2">
        <TextInput
          value={draft}
          onChangeText={setDraft}
          placeholder="Add a focus task…"
          placeholderTextColor="#94A3B8"
          className="flex-1 rounded-2xl border border-zinc-200 bg-white px-3 py-3 text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
          onSubmitEditing={handleAdd}
          returnKeyType="done"
        />
        <TouchableOpacity
          onPress={handleAdd}
          className="items-center justify-center rounded-2xl bg-focus-cyan px-4"
          accessibilityRole="button"
          accessibilityLabel="Add task">
          <Text className="font-semibold text-white">Add</Text>
        </TouchableOpacity>
      </View>

      <View className="gap-2">
        {sortedTasks.length === 0 ? (
          <Text className="text-center text-sm text-zinc-500 dark:text-zinc-400">
            Queue is empty — add your first task.
          </Text>
        ) : (
          sortedTasks.map((task, index) => (
            <TaskItem
              key={task.id}
              task={task}
              isFirst={index === 0}
              isLast={index === sortedTasks.length - 1}
            />
          ))
        )}
      </View>
    </GlassCard>
  );
}