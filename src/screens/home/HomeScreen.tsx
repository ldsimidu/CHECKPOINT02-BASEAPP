import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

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
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
        <Header />
        <View style={styles.topMetaRow}>
          {['06 Apr', '07 Apr', '08 Apr Today', '09 Apr'].map((item, index) => (
            <View
              key={item}
              style={[
                styles.dateChip,
                {
                  backgroundColor: index === 2 ? colors.primary : colors.elevated,
                },
              ]}
            >
              <Text style={{ color: index === 2 ? colors.primaryText : colors.text, fontWeight: '700', fontSize: 12 }}>{item}</Text>
            </View>
          ))}
        </View>

        <View style={[styles.heroCard, { backgroundColor: colors.card }]}>
          <Text style={[styles.welcome, { color: colors.text }]}>Olá, {user?.name}!</Text>
          <Text style={[styles.subtitle, { color: colors.mutedText }]}>Crie e acompanhe suas entregas com estilo.</Text>
        </View>

        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Frase motivacional</Text>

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
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 12,
    paddingBottom: 110,
  },
  topMetaRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  dateChip: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  heroCard: {
    borderRadius: 26,
    padding: 16,
    gap: 6,
  },
  card: {
    borderRadius: 26,
    padding: 14,
    gap: 8,
  },
  welcome: {
    fontSize: 28,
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
