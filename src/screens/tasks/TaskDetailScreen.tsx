import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { CalendarDays, Check, Flag } from 'lucide-react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppDialog } from '../../components/AppDialog';
import { CustomButton } from '../../components/CustomButton';
import { CategoryIcon } from '../../components/CategoryIcon';
import { Header } from '../../components/Header';
import { StatusBadge } from '../../components/StatusBadge';
import { useTasks } from '../../hooks/useTasks';
import { useTheme } from '../../hooks/useTheme';
import { TaskStackParamList } from '../../types/navigation';
import { formatDate } from '../../utils/formatDate';

type Props = NativeStackScreenProps<TaskStackParamList, 'TaskDetail'>;

export function TaskDetailScreen({ route, navigation }: Props): React.JSX.Element {
  const { taskId } = route.params;
  const { getTaskById, deleteTask, updateTask } = useTasks();
  const { colors } = useTheme();
  const [showDeleteDialog, setShowDeleteDialog] = useState<boolean>(false);
  const task = getTaskById(taskId);

  if (!task) {
    return (
      <SafeAreaView style={[styles.notFound, { backgroundColor: colors.background }]} edges={['top', 'bottom']}>
        <Text style={{ color: colors.text }}>Tarefa não encontrada.</Text>
      </SafeAreaView>
    );
  }

  const confirmDelete = (): void => {
    setShowDeleteDialog(true);
  };

  const handleDelete = async (): Promise<void> => {
    await deleteTask(task.id);
    setShowDeleteDialog(false);
    navigation.goBack();
  };

  const priorityLabel =
    task.priority === 'alta' ? 'Alta' : task.priority === 'media' ? 'Média' : 'Baixa';

  const detailCardColor =
    task.status === 'concluida'
      ? colors.success
      : task.priority === 'alta'
        ? colors.warning
        : colors.card;

  const detailTextColor = task.status === 'concluida' || task.priority === 'alta' ? colors.primaryText : colors.text;
  const detailMutedColor =
    task.status === 'concluida' || task.priority === 'alta' ? colors.primaryText : colors.mutedText;

  const toggleStatus = async (): Promise<void> => {
    await updateTask(task.id, {
      title: task.title,
      description: task.description,
      status: task.status === 'concluida' ? 'pendente' : 'concluida',
      priority: task.priority,
      category: task.category,
      categoryIcon: task.categoryIcon,
    });
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={['top', 'bottom']}>
      <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.container}>
        <Header onBackPress={navigation.goBack} />
        <View style={[styles.card, { backgroundColor: detailCardColor }]}>
          <View style={styles.topRow}>
            <StatusBadge status={task.status} />
            <View style={[styles.priorityPill, { backgroundColor: colors.elevated }]}>
              <Flag color={colors.text} size={14} />
              <Text style={[styles.priorityText, { color: colors.text }]}>Prioridade {priorityLabel}</Text>
            </View>
          </View>

          <Text style={[styles.title, { color: detailTextColor }]}>{task.title}</Text>
          <Text style={[styles.text, { color: detailTextColor }]}>{task.description || 'Sem descrição.'}</Text>

          <View style={[styles.metaCard, { backgroundColor: colors.elevated }]}>
            <View style={styles.metaRow}>
              <CategoryIcon iconName={task.categoryIcon} color={colors.primary} size={16} />
              <Text style={[styles.metaText, { color: colors.text }]}>{task.category}</Text>
            </View>
            <View style={styles.metaRow}>
              <CalendarDays color={colors.primary} size={16} />
              <Text style={[styles.metaText, { color: colors.text }]}>Criada em {formatDate(task.createdAt)}</Text>
            </View>
            <View style={styles.metaRow}>
              <Check color={colors.primary} size={16} />
              <Text style={[styles.metaText, { color: colors.text }]}>Atualizada em {formatDate(task.updatedAt)}</Text>
            </View>
          </View>

          <Text style={[styles.helperText, { color: detailMutedColor }]}>
            {task.status === 'concluida'
              ? 'Essa tarefa já foi finalizada.'
              : 'Finalize quando concluir esta entrega.'}
          </Text>
        </View>

        <CustomButton
          title={task.status === 'concluida' ? 'Reabrir tarefa' : 'Marcar como concluída'}
          variant="secondary"
          onPress={toggleStatus}
        />
        <CustomButton title="Editar tarefa" onPress={() => navigation.navigate('TaskForm', { taskId })} />
        <CustomButton title="Excluir tarefa" variant="danger" onPress={confirmDelete} />
      </ScrollView>
      <AppDialog
        visible={showDeleteDialog}
        title="Excluir tarefa"
        message={`Tem certeza que deseja remover "${task.title}"? Essa ação não poderá ser desfeita.`}
        variant="danger"
        onDismiss={() => setShowDeleteDialog(false)}
        actions={[
          {
            label: 'Cancelar',
            variant: 'secondary',
            onPress: () => setShowDeleteDialog(false),
          },
          {
            label: 'Excluir',
            variant: 'danger',
            onPress: () => {
              void handleDelete();
            },
          },
        ]}
      />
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
    gap: 10,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  priorityPill: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '700',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
  },
  text: {
    fontSize: 15,
    lineHeight: 21,
  },
  metaCard: {
    borderRadius: 16,
    padding: 10,
    gap: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  metaText: {
    fontSize: 13,
    fontWeight: '600',
  },
  helperText: {
    fontSize: 12,
    fontWeight: '600',
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
