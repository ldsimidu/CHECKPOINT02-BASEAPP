import React, { useMemo, useState } from 'react';
import { Alert, FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { CustomButton } from '../../components/CustomButton';
import { EmptyState } from '../../components/EmptyState';
import { FilterBar, TaskFilter } from '../../components/FilterBar';
import { Header } from '../../components/Header';
import { TaskCard } from '../../components/TaskCard';
import { useTasks } from '../../hooks/useTasks';
import { useTheme } from '../../hooks/useTheme';
import { TaskStackParamList } from '../../types/navigation';
import { Task } from '../../types/task';

type Props = NativeStackScreenProps<TaskStackParamList, 'TaskList'>;

export function TaskListScreen({ navigation }: Props): React.JSX.Element {
  const { tasks, deleteTask, reloadTasks, isLoadingTasks, taskError } = useTasks();
  const { colors } = useTheme();
  const [filter, setFilter] = useState<TaskFilter>('todas');

  const filteredTasks = useMemo(() => {
    if (filter === 'pendente') {
      return tasks.filter((task) => task.status !== 'concluida');
    }
    if (filter === 'concluida') {
      return tasks.filter((task) => task.status === 'concluida');
    }
    return tasks;
  }, [filter, tasks]);

  const confirmDelete = (task: Task): void => {
    Alert.alert('Confirmar exclusão', `Deseja excluir a tarefa "${task.title}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          await deleteTask(task.id);
        },
      },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header />
      <CustomButton title="Nova tarefa" onPress={() => navigation.navigate('TaskForm')} />
      <FilterBar activeFilter={filter} onChangeFilter={setFilter} />
      {taskError ? <Text style={{ color: colors.danger }}>{taskError}</Text> : null}

      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={isLoadingTasks}
            onRefresh={reloadTasks}
            tintColor={colors.primary}
          />
        }
        renderItem={({ item }) => (
          <TaskCard
            task={item}
            onPress={() => navigation.navigate('TaskDetail', { taskId: item.id })}
            onDelete={() => confirmDelete(item)}
          />
        )}
        ListEmptyComponent={
          <EmptyState
            title="Nenhuma tarefa por aqui"
            description="Cadastre uma tarefa para começar seu fluxo de produtividade."
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 12,
  },
  listContent: {
    paddingBottom: 24,
    gap: 10,
  },
});
