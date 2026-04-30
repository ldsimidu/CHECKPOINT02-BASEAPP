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
  const hasHighlight =
    task.status === 'concluida'
      ? true
      : task.priority === 'alta'
        ? true
        : task.priority === 'media'
          ? true
          : false;
  const cardColor =
    task.status === 'concluida'
      ? colors.danger
      : task.priority === 'alta'
        ? colors.warning
        : task.priority === 'media'
          ? colors.success
          : colors.soft;
  const contentTextColor = hasHighlight ? colors.primaryText : colors.text;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: cardColor,
          opacity: pressed ? 0.92 : 1,
        },
      ]}
    >
      <View style={styles.topRow}>
        <StatusBadge status={task.status} />
        <Pressable onPress={onDelete} style={[styles.actionButton, { backgroundColor: colors.elevated }]}>
          <Text style={[styles.delete, { color: colors.text }]}>×</Text>
        </Pressable>
      </View>

      <Text style={[styles.title, { color: contentTextColor }]}>{task.title}</Text>
      <Text style={[styles.description, { color: contentTextColor }]} numberOfLines={2}>
        {task.description || 'Sem descrição'}
      </Text>

      <View style={styles.infoRow}>
        <View style={styles.categoryRow}>
          {isImage ? (
            <Image source={{ uri: task.categoryIcon }} style={styles.iconImage} />
          ) : (
            <Text style={styles.iconEmoji}>{task.categoryIcon}</Text>
          )}
          <Text style={[styles.infoText, { color: contentTextColor }]}>{task.category}</Text>
        </View>
        <Text style={[styles.infoText, { color: contentTextColor }]}>Prioridade: {task.priority}</Text>
      </View>

      <View style={[styles.footerPill, { backgroundColor: colors.elevated }]}>
        <Text style={[styles.dateText, { color: colors.mutedText }]}>Criada: {formatDate(task.createdAt)}</Text>
        <Text style={[styles.dateText, { color: colors.mutedText }]}>Atualizada: {formatDate(task.updatedAt)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    padding: 16,
    gap: 8,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  delete: {
    fontSize: 24,
    fontWeight: '600',
    lineHeight: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    lineHeight: 24,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
  infoRow: {
    gap: 10,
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
    fontSize: 14,
    fontWeight: '600',
  },
  dateText: {
    fontSize: 12,
    fontWeight: '600',
  },
  footerPill: {
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginTop: 6,
  },
  actionButton: {
    width: 44,
    height: 44,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
