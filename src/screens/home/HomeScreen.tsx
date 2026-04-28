import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { Header } from '../../components/Header';
import { CustomButton } from '../../components/CustomButton';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';
import { fetchMotivationalQuote, MotivationQuote } from '../../services/api';

export function HomeScreen(): React.JSX.Element {
  const navigation = useNavigation();
  const { user } = useAuth();
  const { colors } = useTheme();
  const [quote, setQuote] = useState<MotivationQuote | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');

  const loadQuote = async (): Promise<void> => {
    setError('');
    setIsLoading(true);
    try {
      const result = await fetchMotivationalQuote();
      setQuote(result);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadQuote();
  }, []);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Header />

      <View style={[styles.card, { borderColor: colors.border, backgroundColor: colors.card }]}>
        <Text style={[styles.welcome, { color: colors.text }]}>Bem-vindo(a), {user?.name}!</Text>
        <Text style={[styles.subtitle, { color: colors.mutedText }]}>Sua produtividade começa agora.</Text>
      </View>

      <View style={[styles.card, { borderColor: colors.border, backgroundColor: colors.card }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Frase motivacional do dia</Text>

        {isLoading ? (
          <ActivityIndicator color={colors.primary} />
        ) : error ? (
          <View style={styles.gap}>
            <Text style={{ color: colors.danger }}>{error}</Text>
            <CustomButton title="Tentar novamente" onPress={loadQuote} variant="secondary" />
          </View>
        ) : (
          <View style={styles.gap}>
            <Text style={[styles.quoteText, { color: colors.text }]}>"{quote?.text}"</Text>
            <Text style={[styles.quoteAuthor, { color: colors.mutedText }]}>- {quote?.author}</Text>
            <Pressable onPress={loadQuote}>
              <Text style={[styles.link, { color: colors.primary }]}>Atualizar frase</Text>
            </Pressable>
          </View>
        )}
      </View>

      <CustomButton
        title="Ir para Tarefas"
        onPress={() => navigation.getParent()?.navigate('Tasks' as never)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 12,
  },
  card: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    gap: 8,
  },
  welcome: {
    fontSize: 20,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  quoteText: {
    fontSize: 15,
    lineHeight: 22,
    fontStyle: 'italic',
  },
  quoteAuthor: {
    fontSize: 13,
    fontWeight: '600',
  },
  link: {
    fontSize: 13,
    fontWeight: '700',
  },
  gap: {
    gap: 8,
  },
});
