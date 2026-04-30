import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { CategoryIcon } from './CategoryIcon';
import { Task } from '../types/task';
import { useTheme } from '../hooks/useTheme';
import { StatusBadge } from './StatusBadge';
import { TaskDetail } from './TaskDetail';

interface TaskCardProps {
  task: Task;
  onPress: () => void;
  onDelete: () => void;
  compact?: boolean;
}

export function TaskCard({ task, onPress, onDelete, compact = false }: TaskCardProps): React.JSX.Element {
  const { colors } = useTheme();
  const hasHighlight = task.status === 'concluida' || task.priority === 'alta' || task.priority === 'media';
  const accentColor =
    task.status === 'concluida'
      ? colors.success
      : task.priority === 'alta'
        ? colors.warning
        : task.priority === 'media'
          ? colors.primary
          : colors.soft;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          opacity: pressed ? 0.96 : 1,
        },
      ]}
    >
      <View style={styles.row}>
        <View style={styles.content}>
          <View style={styles.topRow}>
            <StatusBadge status={task.status} />
            <Pressable onPress={onDelete} style={[styles.actionButton, { backgroundColor: colors.elevated }]}>
              <Text style={[styles.delete, { color: colors.text }]}>×</Text>
            </Pressable>
          </View>

          <TaskDetail task={task} compact={compact} />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 24,
    padding: 0,
    gap: 8,
    marginVertical: 6,
    borderWidth: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  accent: {
    width: 8,
    borderTopLeftRadius: 24,
    borderBottomLeftRadius: 24,
  },
  content: {
    flex: 1,
    padding: 14,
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
  iconContainer: {
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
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
