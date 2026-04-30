import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { loadTasks, saveTasks } from '../services/taskStorage';
import { Task, TaskInput } from '../types/task';
import { generateId } from '../utils/generateId';
import { useAuthContext } from './AuthContext';

interface TaskContextValue {
  tasks: Task[];
  isLoadingTasks: boolean;
  taskError: string | null;
  createTask: (input: TaskInput) => Promise<void>;
  updateTask: (taskId: string, input: TaskInput) => Promise<void>;
  deleteTask: (taskId: string) => Promise<void>;
  getTaskById: (taskId: string) => Task | undefined;
  reloadTasks: () => Promise<void>;
}

const TaskContext = createContext<TaskContextValue | undefined>(undefined);

export function TaskProvider({ children }: { children: React.ReactNode }): React.JSX.Element {
  const { user } = useAuthContext();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoadingTasks, setIsLoadingTasks] = useState<boolean>(false);
  const [taskError, setTaskError] = useState<string | null>(null);

  const reloadTasks = useCallback(async () => {
    if (!user) {
      setTasks([]);
      return;
    }

    setIsLoadingTasks(true);
    setTaskError(null);
    try {
      const loaded = await loadTasks(user.id);
      loaded.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
      setTasks(loaded);
    } catch {
      setTaskError('Erro ao carregar tarefas salvas.');
    } finally {
      setIsLoadingTasks(false);
    }
  }, [user]);

  useEffect(() => {
    reloadTasks();
  }, [reloadTasks]);

  const createTask = useCallback(
    async (input: TaskInput) => {
      if (!user) {
        throw new Error('Usuário não autenticado.');
      }
      if (!input.title.trim()) {
        throw new Error('Título é obrigatório.');
      }

      const now = new Date().toISOString();
      const newTask: Task = {
        id: generateId(),
        title: input.title.trim(),
        description: input.description.trim(),
        status: input.status,
        priority: input.priority,
        category: input.category.trim() || 'Projeto Integrador',
        categoryIcon: input.categoryIcon.trim() || 'laptop-minimal-check',
        createdAt: now,
        updatedAt: now,
      };

      const nextTasks = [newTask, ...tasks];
      setTasks(nextTasks);
      await saveTasks(user.id, nextTasks);
    },
    [tasks, user],
  );

  const updateTask = useCallback(
    async (taskId: string, input: TaskInput) => {
      if (!user) {
        throw new Error('Usuário não autenticado.');
      }
      if (!input.title.trim()) {
        throw new Error('Título é obrigatório.');
      }

      const current = tasks.find((task) => task.id === taskId);
      if (!current) {
        throw new Error('Tarefa não encontrada.');
      }

      const nextTasks = tasks.map((task) =>
        task.id === taskId
          ? {
              ...task,
              title: input.title.trim(),
              description: input.description.trim(),
              status: input.status,
              priority: input.priority,
              category: input.category.trim() || 'Projeto Integrador',
              categoryIcon: input.categoryIcon.trim() || 'laptop-minimal-check',
              updatedAt: new Date().toISOString(),
            }
          : task,
      );

      setTasks(nextTasks);
      await saveTasks(user.id, nextTasks);
    },
    [tasks, user],
  );

  const deleteTask = useCallback(
    async (taskId: string) => {
      if (!user) {
        throw new Error('Usuário não autenticado.');
      }
      const nextTasks = tasks.filter((task) => task.id !== taskId);
      setTasks(nextTasks);
      await saveTasks(user.id, nextTasks);
    },
    [tasks, user],
  );

  const getTaskById = useCallback(
    (taskId: string) => tasks.find((task) => task.id === taskId),
    [tasks],
  );

  const value = useMemo(
    () => ({
      tasks,
      isLoadingTasks,
      taskError,
      createTask,
      updateTask,
      deleteTask,
      getTaskById,
      reloadTasks,
    }),
    [createTask, deleteTask, getTaskById, isLoadingTasks, reloadTasks, taskError, tasks, updateTask],
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTaskContext(): TaskContextValue {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTaskContext deve ser usado dentro de TaskProvider.');
  }
  return context;
}
