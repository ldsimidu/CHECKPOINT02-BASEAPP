import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '../hooks/useTheme';

export type TaskFilter = 'todas' | 'pendente' | 'concluida';

interface FilterBarProps {
  activeFilter: TaskFilter;
  onChangeFilter: (value: TaskFilter) => void;
}

const options: Array<{ value: TaskFilter; label: string }> = [
  { value: 'todas', label: 'Todas' },
  { value: 'pendente', label: 'Pendentes' },
  { value: 'concluida', label: 'Concluídas' },
];

export function FilterBar({ activeFilter, onChangeFilter }: FilterBarProps): React.JSX.Element {
  const { colors } = useTheme();

  return (
    <View style={styles.row}>
      {options.map((option) => {
        const isActive = option.value === activeFilter;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChangeFilter(option.value)}
            style={[
              styles.chip,
              {
                borderColor: isActive ? colors.primary : colors.border,
                backgroundColor: isActive ? colors.primary : colors.elevated,
              },
            ]}
          >
            <Text style={[styles.chipText, { color: isActive ? colors.primaryText : colors.text }]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  chip: {
    borderWidth: 1,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '700',
  },
});
