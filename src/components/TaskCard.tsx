import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { Task } from '../types/task';
import { formatDate } from '../utils/formatDate';
import { useTheme } from '../hooks/useTheme';
import { StatusBadge } from './StatusBadge';

interface TaskCardProps {
  task: Task;
  onPress: () => void;
  onDelete: () => void;
}

export function TaskCard({ task, onPress, onDelete }: TaskCardProps): React.JSX.Element {
  const { colors } = useTheme();
  const isImage = task.categoryIcon.startsWith('http');

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          borderColor: colors.border,
          backgroundColor: colors.card,
          opacity: pressed ? 0.9 : 1,
        },
      ]}
    >
      <View style={styles.topRow}>
        <StatusBadge status={task.status} />
        <Pressable onPress={onDelete}>
          <Text style={[styles.delete, { color: colors.danger }]}>Excluir</Text>
        </Pressable>
      </View>

      <Text style={[styles.title, { color: colors.text }]}>{task.title}</Text>
      <Text style={[styles.description, { color: colors.mutedText }]} numberOfLines={2}>
        {task.description || 'Sem descrição'}
      </Text>

      <View style={styles.infoRow}>
        <View style={styles.categoryRow}>
          {isImage ? (
            <Image source={{ uri: task.categoryIcon }} style={styles.iconImage} />
          ) : (
            <Text style={styles.iconEmoji}>{task.categoryIcon}</Text>
          )}
          <Text style={[styles.infoText, { color: colors.text }]}>{task.category}</Text>
        </View>
        <Text style={[styles.infoText, { color: colors.text }]}>Prioridade: {task.priority}</Text>
      </View>

      <Text style={[styles.dateText, { color: colors.mutedText }]}>Criada: {formatDate(task.createdAt)}</Text>
      <Text style={[styles.dateText, { color: colors.mutedText }]}>Atualizada: {formatDate(task.updatedAt)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    gap: 8,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  delete: {
    fontSize: 12,
    fontWeight: '700',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
  },
  description: {
    fontSize: 13,
    lineHeight: 18,
  },
  infoRow: {
    gap: 6,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconEmoji: {
    fontSize: 20,
  },
  iconImage: {
    width: 22,
    height: 22,
    borderRadius: 4,
  },
  infoText: {
    fontSize: 13,
    fontWeight: '500',
  },
  dateText: {
    fontSize: 12,
  },
});
