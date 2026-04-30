import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

import { useTheme } from '../hooks/useTheme';

type ButtonVariant = 'primary' | 'secondary' | 'danger';

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
}

export function CustomButton({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
}: CustomButtonProps): React.JSX.Element {
  const { colors } = useTheme();
  const isDisabled = disabled || loading;

  const background =
    variant === 'primary' ? colors.primary : variant === 'danger' ? colors.danger : colors.elevated;

  const textColor =
    variant === 'primary' ? colors.primaryText : variant === 'secondary' ? colors.text : colors.primaryText;

  return (
    <Pressable
      style={[
        styles.button,
        {
          backgroundColor: isDisabled ? colors.border : background,
          borderColor: variant === 'secondary' ? colors.soft : background,
        },
      ]}
      onPress={onPress}
      disabled={isDisabled}
    >
      {loading ? <ActivityIndicator color={textColor} /> : <Text style={[styles.text, { color: textColor }]}>{title}</Text>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderWidth: 1,
    borderRadius: 999,
    paddingVertical: 14,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '800',
    fontSize: 16,
  },
});
