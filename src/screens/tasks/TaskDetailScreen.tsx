import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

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
      <SafeAreaView style={[styles.notFound, { backgroundColor: colors.background }]} edges={['top', 'bottom']}>
        <Text style={{ color: colors.text }}>Tarefa não encontrada.</Text>
      </SafeAreaView>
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
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={['top', 'bottom']}>
      <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.container}>
        <Header />
        <View style={[styles.card, { backgroundColor: colors.success }]}>
          <Text style={[styles.title, { color: colors.primaryText }]}>{task.title}</Text>
          <StatusBadge status={task.status} />
          <Text style={[styles.text, { color: colors.primaryText }]}>{task.description || 'Sem descrição.'}</Text>
          <Text style={[styles.text, { color: colors.primaryText }]}>
            Categoria: {task.categoryIcon} {task.category}
          </Text>
          <Text style={[styles.text, { color: colors.primaryText }]}>Prioridade: {task.priority}</Text>
          <Text style={[styles.meta, { color: colors.primaryText }]}>Criada em: {formatDate(task.createdAt)}</Text>
          <Text style={[styles.meta, { color: colors.primaryText }]}>Atualizada em: {formatDate(task.updatedAt)}</Text>
        </View>

        <CustomButton title="Editar tarefa" onPress={() => navigation.navigate('TaskForm', { taskId })} />
        <CustomButton title="Excluir tarefa" variant="danger" onPress={confirmDelete} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    padding: 16,
    gap: 12,
    paddingBottom: 110,
  },
  card: {
    borderRadius: 24,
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
