import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Header } from '../../components/Header';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';
import { TreatmentPreference } from '../../types/user';

const treatments: TreatmentPreference[] = ['Sr.', 'Sra.', 'Srta.'];

function getTreatmentKey(userId: number): string {
  return `@taskflow/treatment/${userId}`;
}

export function SettingsScreen(): React.JSX.Element {
  const { user } = useAuth();
  const { mode, setMode, colors } = useTheme();
  const [treatment, setTreatment] = useState<TreatmentPreference>('Sr.');

  useEffect(() => {
    let mounted = true;

    async function loadPreference(): Promise<void> {
      if (!user) {
        return;
      }
      const raw = await AsyncStorage.getItem(getTreatmentKey(user.id));
      if (!raw) {
        return;
      }
      if (mounted && (raw === 'Sr.' || raw === 'Sra.' || raw === 'Srta.')) {
        setTreatment(raw);
      }
    }

    loadPreference();
    return () => {
      mounted = false;
    };
  }, [user]);

  const displayName = useMemo(() => `${treatment} ${user?.name ?? ''}`.trim(), [treatment, user?.name]);

  const selectTreatment = async (value: TreatmentPreference): Promise<void> => {
    setTreatment(value);
    if (user) {
      await AsyncStorage.setItem(getTreatmentKey(user.id), value);
    }
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={['top', 'bottom']}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Header />

        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Perfil</Text>
          <Text style={{ color: colors.text }}>Nome: {displayName}</Text>
          <Text style={{ color: colors.text }}>Username: {user?.username}</Text>
          <Text style={{ color: colors.text }}>Perfil: {user?.role}</Text>
        </View>

        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Tema</Text>
          <View style={styles.row}>
            <Pressable
              style={[
                styles.option,
                {
                  borderColor: colors.border,
                  backgroundColor: mode === 'light' ? colors.primary : colors.elevated,
                },
              ]}
              onPress={() => setMode('light')}
            >
              <Text style={{ color: mode === 'light' ? colors.primaryText : colors.text, fontWeight: '700' }}>Light</Text>
            </Pressable>
            <Pressable
              style={[
                styles.option,
                {
                  borderColor: colors.border,
                  backgroundColor: mode === 'dark' ? colors.primary : colors.elevated,
                },
              ]}
              onPress={() => setMode('dark')}
            >
              <Text style={{ color: mode === 'dark' ? colors.primaryText : colors.text, fontWeight: '700' }}>Dark</Text>
            </Pressable>
          </View>
        </View>

        <View style={[styles.card, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Tratamento</Text>
          <View style={styles.row}>
            {treatments.map((option) => (
              <Pressable
                key={option}
                style={[
                  styles.option,
                  {
                    borderColor: colors.border,
                    backgroundColor: option === treatment ? colors.primary : colors.elevated,
                  },
                ]}
                onPress={() => selectTreatment(option)}
              >
                <Text style={{ color: option === treatment ? colors.primaryText : colors.text, fontWeight: '700' }}>{option}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 16,
    gap: 12,
  },
  card: {
    borderRadius: 22,
    padding: 14,
    gap: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  option: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
});
