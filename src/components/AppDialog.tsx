import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { AlertTriangle, CircleCheckBig, CircleX } from 'lucide-react-native';

import { useTheme } from '../hooks/useTheme';

type DialogVariant = 'success' | 'error' | 'danger' | 'info';
type DialogActionVariant = 'primary' | 'secondary' | 'danger';

interface DialogAction {
  label: string;
  onPress: () => void;
  variant?: DialogActionVariant;
}

interface AppDialogProps {
  visible: boolean;
  title: string;
  message: string;
  actions: DialogAction[];
  variant?: DialogVariant;
  onDismiss?: () => void;
}

export function AppDialog({
  visible,
  title,
  message,
  actions,
  variant = 'info',
  onDismiss,
}: AppDialogProps): React.JSX.Element {
  const { colors } = useTheme();

  const accentColor = variant === 'success' ? colors.success : variant === 'info' ? colors.primary : colors.danger;
  const Icon = variant === 'success' ? CircleCheckBig : variant === 'error' ? CircleX : AlertTriangle;

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onDismiss}>
      <View style={styles.overlay}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onDismiss}
          disabled={!onDismiss}
          accessibilityRole="button"
          accessibilityLabel="Fechar diálogo"
        />

        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.iconWrap, { backgroundColor: accentColor }]}>
            <Icon color={colors.primaryText} size={20} />
          </View>

          <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
          <Text style={[styles.message, { color: colors.mutedText }]}>{message}</Text>

          <View style={styles.actions}>
            {actions.map((action) => {
              const actionVariant = action.variant ?? 'secondary';
              const backgroundColor =
                actionVariant === 'primary'
                  ? colors.primary
                  : actionVariant === 'danger'
                    ? colors.danger
                    : colors.elevated;
              const textColor = actionVariant === 'secondary' ? colors.text : colors.primaryText;

              return (
                <Pressable
                  key={action.label}
                  onPress={action.onPress}
                  style={[styles.actionButton, { backgroundColor }]}
                >
                  <Text style={[styles.actionText, { color: textColor }]}>{action.label}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'center',
    paddingHorizontal: 18,
  },
  card: {
    borderRadius: 22,
    borderWidth: 1,
    padding: 16,
    gap: 10,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
  },
  message: {
    fontSize: 14,
    lineHeight: 20,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 6,
  },
  actionButton: {
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '800',
  },
});
