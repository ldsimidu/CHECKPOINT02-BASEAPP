import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';

import { CustomButton } from '../../components/CustomButton';
import { CustomInput } from '../../components/CustomInput';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';

export function LoginScreen(): React.JSX.Element {
  const { login } = useAuth();
  const { colors } = useTheme();
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const onSubmit = async (): Promise<void> => {
    setIsSubmitting(true);
    setError('');

    const result = await login(username, password);
    if (!result.success) {
      setError(result.message ?? 'Erro ao autenticar.');
    }

    setIsSubmitting(false);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.text }]}>TaskFlow</Text>
        <Text style={[styles.subtitle, { color: colors.mutedText }]}>Login simples para começar</Text>

        <CustomInput
          label="Usuário"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
          placeholder="admin ou user"
        />
        <CustomInput
          label="Senha"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="123"
          onSubmitEditing={onSubmit}
        />

        {error ? <Text style={[styles.error, { color: colors.danger }]}>{error}</Text> : null}

        <CustomButton title="Entrar" onPress={onSubmit} loading={isSubmitting} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    borderWidth: 1,
    borderRadius: 14,
    padding: 16,
    gap: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 6,
  },
  error: {
    fontSize: 13,
    fontWeight: '600',
  },
});
