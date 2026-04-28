import AsyncStorage from '@react-native-async-storage/async-storage';

import { Task } from '../types/task';

function getTaskStorageKey(userId: number): string {
  return `@taskflow/tasks/${userId}`;
}

export async function loadTasks(userId: number): Promise<Task[]> {
  const raw = await AsyncStorage.getItem(getTaskStorageKey(userId));
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw) as Task[];
    return parsed;
  } catch {
    return [];
  }
}

export async function saveTasks(userId: number, tasks: Task[]): Promise<void> {
  await AsyncStorage.setItem(getTaskStorageKey(userId), JSON.stringify(tasks));
}

export async function clearTasks(userId: number): Promise<void> {
  await AsyncStorage.removeItem(getTaskStorageKey(userId));
}
