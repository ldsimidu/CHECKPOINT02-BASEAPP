import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppDialog } from '../../components/AppDialog';
import { CustomButton } from '../../components/CustomButton';
import { CategoryIcon } from '../../components/CategoryIcon';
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
const statusLabels: Record<TaskStatus, string> = {
  pendente: 'Pendente',
  em_andamento: 'Em andamento',
  concluida: 'Concluída',
};
const priorityLabels: Record<TaskPriority, string> = {
  baixa: 'Baixa',
  media: 'Média',
  alta: 'Alta',
};

type FeedbackDialog = {
  title: string;
  message: string;
  variant: 'success' | 'error';
};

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
  const [category, setCategory] = useState<string>(existingTask?.category ?? 'Projeto Integrador');
  const [categoryIcon, setCategoryIcon] = useState<string>(existingTask?.categoryIcon ?? 'laptop-minimal-check');
  const [titleError, setTitleError] = useState<string>('');
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [categories, setCategories] = useState<CategoryOption[]>([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState<boolean>(true);
  const [feedbackDialog, setFeedbackDialog] = useState<FeedbackDialog | null>(null);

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

      setFeedbackDialog({
        title: 'Sucesso!',
        message: `Tarefa ${isEditing ? 'atualizada' : 'criada'} com sucesso.`,
        variant: 'success',
      });
    } catch (err) {
      setFeedbackDialog({
        title: 'Não foi possível salvar',
        message: (err as Error).message,
        variant: 'error',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const closeFeedbackDialog = (): void => {
    const shouldGoBack = feedbackDialog?.variant === 'success';
    setFeedbackDialog(null);

    if (shouldGoBack) {
      navigation.goBack();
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
      <ScrollView
        style={{ backgroundColor: colors.background }}
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Header onBackPress={navigation.goBack} />
        <View style={styles.heroBlock}>
          <Text style={[styles.title, { color: colors.text }]}>{isEditing ? 'Editar tarefa' : 'Nova tarefa'}</Text>
        </View>

        <View style={[styles.formSection, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Informações principais</Text>
          <CustomInput label="Título" value={title} onChangeText={setTitle} error={titleError}
            placeholder="Ex.: Revisar checkpoint de mobile" />
          <CustomInput
            label="Descrição"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            placeholder="Detalhes ou observações"
            textAlignVertical="top"
          />
        </View>

        <View style={[styles.formSection, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Categoria</Text>
          <Text style={[styles.sectionHint, { color: colors.mutedText }]}>Selecione uma categoria rápida ou personalize abaixo.</Text>
          {isLoadingCategories ? (
            <View style={[styles.loadingRow, { backgroundColor: colors.elevated }]}>
              <ActivityIndicator color={colors.primary} />
              <Text style={[styles.loadingText, { color: colors.mutedText }]}>Carregando categorias</Text>
            </View>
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
                        borderColor: selected ? colors.primary : colors.border,
                        backgroundColor: selected ? colors.primary : colors.elevated,
                      },
                    ]}
                  >
                    <View style={styles.chipContent}>
                      <CategoryIcon iconName={item.icon} color={selected ? colors.primaryText : colors.primary} size={16} />
                      <Text style={{ color: selected ? colors.primaryText : colors.text, fontWeight: '700' }}>
                        {item.name}
                      </Text>
                    </View>
                  </Pressable>
                );
              })}
            </View>
          )}
          <CustomInput label="Categoria personalizada" value={category} onChangeText={setCategory} placeholder="Ex.: Faculdade, Trabalho, Casa" />
        </View>

        <View style={[styles.formSection, { backgroundColor: colors.card }]}>
          <View style={styles.block}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Status</Text>
            <View style={styles.optionsWrap}>
              {statuses.map((item) => (
                <Pressable
                  key={item}
                  onPress={() => setStatus(item)}
                  style={[
                    styles.chip,
                    {
                      borderColor: status === item ? colors.primary : colors.border,
                      backgroundColor: status === item ? colors.primary : colors.elevated,
                    },
                  ]}
                >
                  <Text style={{ color: status === item ? colors.primaryText : colors.text, fontWeight: '700' }}>
                    {statusLabels[item]}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          <View style={styles.block}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Prioridade</Text>
            <View style={styles.optionsWrap}>
              {priorities.map((item) => (
                <Pressable
                  key={item}
                  onPress={() => setPriority(item)}
                  style={[
                    styles.chip,
                    {
                      borderColor: priority === item ? colors.primary : colors.border,
                      backgroundColor: priority === item ? colors.primary : colors.elevated,
                    },
                  ]}
                >
                  <Text style={{ color: priority === item ? colors.primaryText : colors.text, fontWeight: '700' }}>
                    {priorityLabels[item]}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        </View>

        <View style={[styles.summaryCard, { backgroundColor: colors.elevated, borderColor: colors.border }]}>
          <Text style={[styles.summaryTitle, { color: colors.mutedText }]}>Resumo</Text>
          <View style={styles.summaryCategoryRow}>
            <CategoryIcon iconName={categoryIcon} color={colors.primary} size={18} />
            <Text style={[styles.summaryCategoryText, { color: colors.mutedText }]} numberOfLines={1}>
              {category}
            </Text>
          </View>
          <Text style={[styles.summaryHeadline, { color: colors.text }]} numberOfLines={2}>
            {title || 'Título vazio'}
          </Text>
          <Text style={[styles.summaryDescription, { color: colors.mutedText }]} numberOfLines={3}>
            {description || 'Nenhuma descrição fornecida.'}
          </Text>
          <Text style={[styles.summaryMeta, { color: colors.mutedText }]}>
            {statusLabels[status]} • Prioridade {priorityLabels[priority].toLowerCase()}
          </Text>
        </View>

        <View style={styles.footerAction}>
          <CustomButton title={isEditing ? 'Salvar alterações' : 'Criar tarefa'} onPress={save} loading={isSaving} />
        </View>
      </ScrollView>
      <AppDialog
        visible={Boolean(feedbackDialog)}
        title={feedbackDialog?.title ?? ''}
        message={feedbackDialog?.message ?? ''}
        variant={feedbackDialog?.variant}
        onDismiss={closeFeedbackDialog}
        actions={[
          {
            label: feedbackDialog?.variant === 'success' ? 'Perfeito' : 'Entendi',
            variant: feedbackDialog?.variant === 'success' ? 'primary' : 'secondary',
            onPress: closeFeedbackDialog,
          },
        ]}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    paddingHorizontal: 16,
    paddingTop: 12,
    gap: 14,
    paddingBottom: 110,
  },
  heroBlock: {
    gap: 6,
    paddingHorizontal: 4,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    maxWidth: 320,
  },
  formSection: {
    borderRadius: 24,
    paddingHorizontal: 14,
    paddingVertical: 14,
    gap: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  sectionHint: {
    fontSize: 13,
    lineHeight: 18,
  },
  loadingRow: {
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  loadingText: {
    fontSize: 13,
    fontWeight: '600',
  },
  block: {
    gap: 8,
  },
  optionsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  chipContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  summaryCard: {
    borderRadius: 24,
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 14,
    gap: 6,
  },
  summaryCategoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  summaryCategoryText: {
    fontSize: 13,
    fontWeight: '700',
  },
  summaryTitle: {
    fontSize: 12,
    letterSpacing: 0.4,
    fontWeight: '800',
  },
  summaryHeadline: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '800',
  },
  summaryDescription: {
    fontSize: 13,
    lineHeight: 18,
  },
  summaryMeta: {
    fontSize: 12,
    lineHeight: 17,
    fontWeight: '600',
  },
  footerAction: {
    paddingTop: 4,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
