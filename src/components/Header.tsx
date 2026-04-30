import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { ArrowLeft, LogOut, User2 } from 'lucide-react-native';

import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';

type HeaderProps = {
  onBackPress?: () => void;
};

export function Header({ onBackPress }: HeaderProps): React.JSX.Element {
  const { user, logout } = useAuth();
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.card, shadowColor: colors.primary, shadowOpacity: 0.08, shadowRadius: 8, elevation: 2 }]}> 
      <View style={styles.leftBlock}>
        {onBackPress ? (
          <Pressable
            style={[styles.backButton, { backgroundColor: colors.elevated }]}
            onPress={onBackPress}
            accessibilityLabel="Voltar"
          >
            <ArrowLeft color={colors.primary} size={20} />
          </Pressable>
        ) : null}
        <View style={[styles.avatar, { backgroundColor: colors.elevated }]}> 
          <User2 color={colors.primary} size={28} />
        </View>
        <View style={styles.textContainer}>
          <Text style={[styles.subtitle, { color: colors.mutedText }]}>Bem-vindo(a),</Text>
          <Text style={[styles.name, { color: colors.text }]} numberOfLines={1}>
            {user?.name ?? 'Sem usuário'}
          </Text>
          <Text style={[styles.role, { color: colors.mutedText }]}>{user?.role ?? 'guest'}</Text>
        </View>
      </View>
      <Pressable style={[styles.logoutButton, { backgroundColor: colors.primary }]} onPress={logout} accessibilityLabel="Sair">
        <LogOut color={colors.primaryText} size={22} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 24,
    paddingVertical: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  leftBlock: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
    minWidth: 0,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 2,
    overflow: 'hidden',
  },
  avatarImg: {
    width: 48,
    height: 48,
    borderRadius: 24,
    resizeMode: 'cover',
  },
  textContainer: {
    flexShrink: 1,
    minWidth: 0,
  },
  name: {
    fontSize: 22,
    fontWeight: '800',
    maxWidth: 160,
  },
  subtitle: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 2,
    letterSpacing: 0.2,
  },
  role: {
    fontSize: 12,
    opacity: 0.7,
  },
  logoutButton: {
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginLeft: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  backButton: {
    width: 38,
    height: 38,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoutText: {
    fontWeight: '800',
    fontSize: 14,
    marginLeft: 4,
  },
});
