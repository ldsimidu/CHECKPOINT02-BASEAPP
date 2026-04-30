import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { TaskStatus } from '../types/task';
import { useTheme } from '../hooks/useTheme';

interface StatusBadgeProps {
  status: TaskStatus;
}

const statusLabel: Record<TaskStatus, string> = {
  pendente: 'Pendente',
  em_andamento: 'Em andamento',
  concluida: 'Concluída',
};

export function StatusBadge({ status }: StatusBadgeProps): React.JSX.Element {
  const { colors } = useTheme();

  const background =
    status === 'pendente' ? '#222327' : status === 'em_andamento' ? '#2E2F35' : '#20242B';
  const textColor = status === 'pendente' ? '#F1CF65' : status === 'em_andamento' ? '#FFFFFF' : '#BDE09B';

  return (
    <View style={[styles.badge, { backgroundColor: background }]}>
      <Text style={[styles.text, { color: textColor }]}>{statusLabel[status]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  text: {
    fontWeight: '700',
    fontSize: 12,
  },
});
