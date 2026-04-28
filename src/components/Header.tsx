import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';

export function Header(): React.JSX.Element {
  const { user, logout } = useAuth();
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { borderColor: colors.border, backgroundColor: colors.card }]}>
      <View style={styles.textContainer}>
        <Text style={[styles.name, { color: colors.text }]}>
          {user?.name ?? 'Sem usuário'} ({user?.role ?? 'guest'})
        </Text>
        <Text style={[styles.subtitle, { color: colors.mutedText }]}>TaskFlow App</Text>
      </View>
      <Pressable style={[styles.logoutButton, { borderColor: colors.border }]} onPress={logout}>
        <Text style={[styles.logoutText, { color: colors.text }]}>Logout</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textContainer: {
    flexShrink: 1,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 13,
    marginTop: 2,
  },
  logoutButton: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  logoutText: {
    fontWeight: '700',
    fontSize: 13,
  },
});
