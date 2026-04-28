import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { CustomButton } from '../../components/CustomButton';
import { Header } from '../../components/Header';
import { StatusBadge } from '../../components/StatusBadge';
import { useTasks } from '../../hooks/useTasks';
import { useTheme } from '../../hooks/useTheme';
import { TaskStackParamList } from '../../types/navigation';
import { formatDate } from '../../utils/formatDate';

type Props = NativeStackScreenProps<TaskStackParamList, 'TaskDetail'>;

export function TaskDetailScreen({ route, navigation }: Props): React.JSX.Element {
  const { taskId } = route.params;
  const { getTaskById, deleteTask } = useTasks();
  const { colors } = useTheme();
  const task = getTaskById(taskId);

  if (!task) {
    return (
      <View style={[styles.notFound, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.text }}>Tarefa não encontrada.</Text>
      </View>
    );
  }

  const confirmDelete = (): void => {
    Alert.alert('Excluir tarefa', `Deseja remover "${task.title}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          await deleteTask(task.id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.container}>
      <Header />
      <View style={[styles.card, { borderColor: colors.border, backgroundColor: colors.card }]}>
        <Text style={[styles.title, { color: colors.text }]}>{task.title}</Text>
        <StatusBadge status={task.status} />
        <Text style={[styles.text, { color: colors.text }]}>{task.description || 'Sem descrição.'}</Text>
        <Text style={[styles.text, { color: colors.text }]}>
          Categoria: {task.categoryIcon} {task.category}
        </Text>
        <Text style={[styles.text, { color: colors.text }]}>Prioridade: {task.priority}</Text>
        <Text style={[styles.meta, { color: colors.mutedText }]}>Criada em: {formatDate(task.createdAt)}</Text>
        <Text style={[styles.meta, { color: colors.mutedText }]}>Atualizada em: {formatDate(task.updatedAt)}</Text>
      </View>

      <CustomButton title="Editar tarefa" onPress={() => navigation.navigate('TaskForm', { taskId })} />
      <CustomButton title="Excluir tarefa" variant="danger" onPress={confirmDelete} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 12,
  },
  card: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    gap: 8,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
  },
  text: {
    fontSize: 15,
    lineHeight: 21,
  },
  meta: {
    fontSize: 12,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
