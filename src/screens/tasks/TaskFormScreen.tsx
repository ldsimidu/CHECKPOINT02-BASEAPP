import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View, Alert, Pressable } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CustomButton } from '../../components/CustomButton';
import { CustomInput } from '../../components/CustomInput';
import { Header } from '../../components/Header';
import { useTasks } from '../../hooks/useTasks';
import { useTheme } from '../../hooks/useTheme';
import { fetchTaskCategories, CategoryOption } from '../../services/api';
import { TaskPriority, TaskStatus } from '../../types/task';
import { TaskStackParamList } from '../../types/navigation';

type Props = NativeStackScreenProps<TaskStackParamList, 'TaskForm'>;

const priorities: TaskPriority[] = ['baixa', 'media', 'alta'];
const statuses: TaskStatus[] = ['pendente', 'em_andamento', 'concluida'];

export function TaskFormScreen({ navigation, route }: Props): React.JSX.Element {
  const { colors } = useTheme();
  const { createTask, updateTask, getTaskById } = useTasks();
  const taskId = route.params?.taskId;
  const existingTask = useMemo(() => (taskId ? getTaskById(taskId) : undefined), [getTaskById, taskId]);
  const isEditing = Boolean(taskId);

  const [title, setTitle] = useState<string>(existingTask?.title ?? '');
  const [description, setDescription] = useState<string>(existingTask?.description ?? '');
  const [status, setStatus] = useState<TaskStatus>(existingTask?.status ?? 'pendente');
  const [priority, setPriority] = useState<TaskPriority>(existingTask?.priority ?? 'media');
  const [category, setCategory] = useState<string>(existingTask?.category ?? 'Pessoal');
  const [categoryIcon, setCategoryIcon] = useState<string>(existingTask?.categoryIcon ?? '🗂️');
  const [titleError, setTitleError] = useState<string>('');
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState<boolean>(true);

  useEffect(() => {
    let mounted = true;

    async function loadCategories(): Promise<void> {
      const result = await fetchTaskCategories();
      if (mounted) {
        setCategories(result);
        setIsLoadingCategories(false);
      }
    }

    loadCategories();

    return () => {
      mounted = false;
    };
  }, []);

  const save = async (): Promise<void> => {
    if (!title.trim()) {
      setTitleError('Título é obrigatório.');
      return;
    }

    setTitleError('');
    setIsSaving(true);

    try {
      const payload = {
        title,
        description,
        status,
        priority,
        category,
        categoryIcon,
      };

      if (isEditing && taskId) {
        await updateTask(taskId, payload);
      } else {
        await createTask(payload);
      }

      Alert.alert('Sucesso', `Tarefa ${isEditing ? 'atualizada' : 'criada'} com sucesso.`);
      navigation.goBack();
    } catch (err) {
      Alert.alert('Erro', (err as Error).message);
    } finally {
      setIsSaving(false);
    }
  };

  if (isEditing && !existingTask) {
    return (
      <SafeAreaView style={[styles.notFound, { backgroundColor: colors.background }]} edges={['top', 'bottom']}>
        <Text style={{ color: colors.text }}>Tarefa não encontrada.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]} edges={['top', 'bottom']}>
      <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.container}>
        <Header />
        <View style={styles.formCard}>
          <Text style={styles.title}>{isEditing ? 'Hey, Edit task' : 'Hey, Create new task'}</Text>

          <CustomInput label="Task Title" value={title} onChangeText={setTitle} error={titleError} placeholder="Digite um título" />
          <CustomInput
            label="Task Details"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            placeholder="Detalhes da tarefa"
          />
          <CustomInput label="Categoria (texto)" value={category} onChangeText={setCategory} />

          <View style={styles.block}>
            <Text style={styles.blockTitle}>Category</Text>
            {isLoadingCategories ? (
              <ActivityIndicator color="#1F1F23" />
            ) : (
              <View style={styles.optionsWrap}>
                {categories.map((item) => {
                  const selected = category === item.name;
                  return (
                    <Pressable
                      key={item.name}
                      onPress={() => {
                        setCategory(item.name);
                        setCategoryIcon(item.icon);
                      }}
                      style={[
                        styles.chip,
                        {
                          borderColor: '#C24C49',
                          backgroundColor: selected ? '#1F1F23' : '#EE6F6A',
                        },
                      ]}
                    >
                      <Text style={{ color: selected ? '#FFFFFF' : '#111111', fontWeight: '700' }}>
                        {item.icon} {item.name}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            )}
          </View>

          <View style={styles.block}>
            <Text style={styles.blockTitle}>Status</Text>
            <View style={styles.optionsWrap}>
              {statuses.map((item) => (
                <Pressable
                  key={item}
                  onPress={() => setStatus(item)}
                  style={[
                    styles.chip,
                    {
                      borderColor: '#C24C49',
                      backgroundColor: status === item ? '#1F1F23' : '#EE6F6A',
                    },
                  ]}
                >
                  <Text style={{ color: status === item ? '#FFFFFF' : '#111111', fontWeight: '700' }}>{item}</Text>
                </Pressable>
              ))}
            </View>
          </View>

          <View style={styles.block}>
            <Text style={styles.blockTitle}>Priority</Text>
            <View style={styles.optionsWrap}>
              {priorities.map((item) => (
                <Pressable
                  key={item}
                  onPress={() => setPriority(item)}
                  style={[
                    styles.chip,
                    {
                      borderColor: '#C24C49',
                      backgroundColor: priority === item ? '#1F1F23' : '#EE6F6A',
                    },
                  ]}
                >
                  <Text style={{ color: priority === item ? '#FFFFFF' : '#111111', fontWeight: '700' }}>{item}</Text>
                </Pressable>
              ))}
            </View>
          </View>

          <CustomButton title={isEditing ? 'Save task' : 'Create task'} onPress={save} loading={isSaving} variant="secondary" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    padding: 16,
    gap: 12,
    paddingBottom: 110,
  },
  formCard: {
    borderRadius: 28,
    padding: 16,
    gap: 12,
    backgroundColor: '#F06A65',
  },
  title: {
    fontSize: 34,
    fontWeight: '800',
    color: '#101010',
  },
  block: {
    gap: 8,
  },
  blockTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111111',
  },
  optionsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
