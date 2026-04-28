import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View, Alert, Pressable } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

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
      <View style={[styles.notFound, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.text }}>Tarefa não encontrada.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.container}>
      <Header />
      <Text style={[styles.title, { color: colors.text }]}>{isEditing ? 'Editar tarefa' : 'Cadastrar tarefa'}</Text>

      <CustomInput label="Título" value={title} onChangeText={setTitle} error={titleError} placeholder="Ex: Estudar React Native" />
      <CustomInput
        label="Descrição"
        value={description}
        onChangeText={setDescription}
        multiline
        numberOfLines={4}
        placeholder="Detalhes da tarefa"
      />
      <CustomInput label="Categoria (texto)" value={category} onChangeText={setCategory} />

      <View style={styles.block}>
        <Text style={[styles.blockTitle, { color: colors.text }]}>Categoria (ícone/imagem)</Text>
        {isLoadingCategories ? (
          <ActivityIndicator color={colors.primary} />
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
                      borderColor: colors.border,
                      backgroundColor: selected ? colors.primary : colors.card,
                    },
                  ]}
                >
                  <Text style={{ color: selected ? '#FFFFFF' : colors.text, fontWeight: '700' }}>
                    {item.icon} {item.name}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        )}
      </View>

      <View style={styles.block}>
        <Text style={[styles.blockTitle, { color: colors.text }]}>Status</Text>
        <View style={styles.optionsWrap}>
          {statuses.map((item) => (
            <Pressable
              key={item}
              onPress={() => setStatus(item)}
              style={[
                styles.chip,
                {
                  borderColor: colors.border,
                  backgroundColor: status === item ? colors.primary : colors.card,
                },
              ]}
            >
              <Text style={{ color: status === item ? '#FFFFFF' : colors.text, fontWeight: '700' }}>{item}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.block}>
        <Text style={[styles.blockTitle, { color: colors.text }]}>Prioridade</Text>
        <View style={styles.optionsWrap}>
          {priorities.map((item) => (
            <Pressable
              key={item}
              onPress={() => setPriority(item)}
              style={[
                styles.chip,
                {
                  borderColor: colors.border,
                  backgroundColor: priority === item ? colors.primary : colors.card,
                },
              ]}
            >
              <Text style={{ color: priority === item ? '#FFFFFF' : colors.text, fontWeight: '700' }}>{item}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <CustomButton title={isEditing ? 'Salvar alterações' : 'Salvar tarefa'} onPress={save} loading={isSaving} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    gap: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
  },
  block: {
    gap: 8,
  },
  blockTitle: {
    fontSize: 14,
    fontWeight: '700',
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
