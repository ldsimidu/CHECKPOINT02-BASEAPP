import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

import { CategoryIcon } from './CategoryIcon';
import { Task } from '../types/task';
import { formatDate } from '../utils/formatDate';
import { useTheme } from '../hooks/useTheme';

interface TaskDetailProps {
  task: Task;
  compact?: boolean;
}

export function TaskDetail({ task, compact = false }: TaskDetailProps): React.JSX.Element {
  const { colors } = useTheme();
  const isImage = task.categoryIcon.startsWith('http');

  return (
    <View style={compact ? styles.containerCompact : styles.container}>
      <Text style={[compact ? styles.titleCompact : styles.title, { color: colors.text }]} numberOfLines={2}>
        {task.title}
      </Text>

      {!compact ? (
        <Text style={[styles.description, { color: colors.mutedText }]} numberOfLines={2}>
          {task.description || 'Sem descrição'}
        </Text>
      ) : null}

      <View style={styles.infoRow}>
        <View style={styles.categoryRow}>
          {isImage ? (
            <Image source={{ uri: task.categoryIcon }} style={styles.iconImage} />
          ) : (
            <View style={styles.iconContainer}>
              <CategoryIcon iconName={task.categoryIcon} color={colors.primary} size={16} />
            </View>
          )}
          <Text style={[styles.infoText, { color: colors.mutedText }]} numberOfLines={1}>
            {task.category}
          </Text>
        </View>

        <Text style={[styles.infoText, { color: colors.mutedText }]}>Prioridade: {task.priority}</Text>
      </View>

      <View style={[styles.footerPill, compact ? styles.footerPillCompact : null]}>
        <Text style={[styles.dateText, { color: colors.mutedText }]}>Criada: {formatDate(task.createdAt)}</Text>
        <Text style={[styles.dateText, { color: colors.mutedText }]}>Atualizada: {formatDate(task.updatedAt)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  containerCompact: {
    gap: 4,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    lineHeight: 24,
  },
  titleCompact: {
    fontSize: 16,
    fontWeight: '800',
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  iconContainer: {
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconImage: {
    width: 20,
    height: 20,
    borderRadius: 4,
  },
  infoText: {
    fontSize: 13,
    fontWeight: '600',
  },
  dateText: {
    fontSize: 12,
    fontWeight: '600',
  },
  footerPill: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginTop: 6,
    alignSelf: 'flex-start',
  },
  footerPillCompact: {
    marginTop: 2,
    paddingVertical: 4,
  },
});
