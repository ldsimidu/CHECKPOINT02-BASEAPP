import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';

export function Header(): React.JSX.Element {
  const { user, logout } = useAuth();
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.card }]}>
      <View style={styles.textContainer}>
        <Text style={[styles.subtitle, { color: colors.mutedText }]}>Manage Your Task</Text>
        <Text style={[styles.name, { color: colors.text }]}>
          {user?.name ?? 'Sem usuário'}
        </Text>
        <Text style={[styles.role, { color: colors.mutedText }]}>{user?.role ?? 'guest'}</Text>
      </View>
      <Pressable style={[styles.logoutButton, { backgroundColor: colors.primary }]} onPress={logout}>
        <Text style={[styles.logoutText, { color: colors.primaryText }]}>Logout</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 24,
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textContainer: {
    flexShrink: 1,
  },
  name: {
    fontSize: 22,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 2,
  },
  role: {
    fontSize: 12,
  },
  logoutButton: {
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  logoutText: {
    fontWeight: '800',
    fontSize: 14,
  },
});
