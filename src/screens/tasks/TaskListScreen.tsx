import React, { useMemo, useState } from "react";
import { FlatList, RefreshControl, StyleSheet, Text, View } from "react-native";
import { ClipboardList } from "lucide-react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";

import { AppDialog } from "../../components/AppDialog";
import { CustomButton } from "../../components/CustomButton";
import { EmptyState } from "../../components/EmptyState";
import { FilterBar, TaskFilter } from "../../components/FilterBar";
import { TaskCard } from "../../components/TaskCard";
import { useTasks } from "../../hooks/useTasks";
import { useTheme } from "../../hooks/useTheme";
import { TaskStackParamList } from "../../types/navigation";
import { Task } from "../../types/task";
import { Header } from "../../components/Header";

type Props = NativeStackScreenProps<TaskStackParamList, "TaskList">;

export function TaskListScreen({ navigation }: Props): React.JSX.Element {
  const { tasks, deleteTask, reloadTasks, isLoadingTasks, taskError } =
    useTasks();
  const { colors } = useTheme();
  const [filter, setFilter] = useState<TaskFilter>("todas");
  const [taskPendingDelete, setTaskPendingDelete] = useState<Task | null>(null);

  const filteredTasks = useMemo(() => {
    if (filter === "pendente") {
      return tasks.filter((task) => task.status !== "concluida");
    }
    if (filter === "concluida") {
      return tasks.filter((task) => task.status === "concluida");
    }
    return tasks;
  }, [filter, tasks]);

  const summary = useMemo(() => {
    const pending = tasks.filter((task) => task.status !== "concluida").length;
    const completed = tasks.filter(
      (task) => task.status === "concluida",
    ).length;
    return {
      total: tasks.length,
      pending,
      completed,
    };
  }, [tasks]);

  const activeFilterLabel =
    filter === "todas"
      ? "Todas as tarefas"
      : filter === "pendente"
        ? "Pendentes"
        : "Concluídas";

  const confirmDelete = (task: Task): void => {
    setTaskPendingDelete(task);
  };

  const handleDelete = async (): Promise<void> => {
    if (!taskPendingDelete) {
      return;
    }

    await deleteTask(taskPendingDelete.id);
    setTaskPendingDelete(null);
  };

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={["top"]}
    >
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Header />
        <View style={[styles.summaryCard, { backgroundColor: colors.card }]}>
          <View style={styles.titleRow}>
            <ClipboardList color={colors.primary} size={18} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Minhas tarefas
            </Text>
          </View>
          <View style={styles.summaryRow}>
            <View
              style={[styles.summaryPill, { backgroundColor: colors.elevated }]}
            >
              <Text style={[styles.summaryLabel, { color: colors.mutedText }]}>
                Total
              </Text>
              <Text style={[styles.summaryValue, { color: colors.text }]}>
                {summary.total}
              </Text>
            </View>
            <View
              style={[styles.summaryPill, { backgroundColor: colors.elevated }]}
            >
              <Text style={[styles.summaryLabel, { color: colors.mutedText }]}>
                Pendentes
              </Text>
              <Text style={[styles.summaryValue, { color: colors.text }]}>
                {summary.pending}
              </Text>
            </View>
            <View
              style={[styles.summaryPill, { backgroundColor: colors.elevated }]}
            >
              <Text style={[styles.summaryLabel, { color: colors.mutedText }]}>
                Concluídas
              </Text>
              <Text style={[styles.summaryValue, { color: colors.text }]}>
                {summary.completed}
              </Text>
            </View>
          </View>
          <View style={styles.actionsRow}>
            <CustomButton
              title="+ Criar nova tarefa"
              onPress={() => navigation.navigate("TaskForm")}
            />
          </View>
        </View>

        <View style={styles.filterHeader}>
          <Text style={[styles.filterTitle, { color: colors.text }]}>
            {activeFilterLabel}
          </Text>
          <Text style={[styles.filterCount, { color: colors.mutedText }]}>
            {filteredTasks.length} item{filteredTasks.length !== 1 ? "s" : ""}
          </Text>
        </View>
        <FilterBar activeFilter={filter} onChangeFilter={setFilter} />
        {taskError ? (
          <View
            style={[
              styles.errorCard,
              { backgroundColor: colors.card, borderColor: colors.danger },
            ]}
          >
            <Text style={{ color: colors.danger }}>{taskError}</Text>
            <CustomButton
              title="Tentar novamente"
              variant="secondary"
              onPress={reloadTasks}
            />
          </View>
        ) : null}

        <FlatList
          data={filteredTasks}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={isLoadingTasks}
              onRefresh={reloadTasks}
              tintColor={colors.primary}
            />
          }
          renderItem={({ item }) => (
            <TaskCard
              task={item}
              onPress={() =>
                navigation.navigate("TaskDetail", { taskId: item.id })
              }
              onDelete={() => confirmDelete(item)}
              compact
            />
          )}
          ListEmptyComponent={
            <EmptyState
              title={
                filter === "concluida"
                  ? "Nenhuma tarefa concluída"
                  : "Nenhuma tarefa por aqui"
              }
              description={
                filter === "pendente"
                  ? "Quando houver tarefas pendentes, elas aparecerão aqui."
                  : filter === "concluida"
                    ? "Finalize uma tarefa para acompanhar seu histórico de entregas."
                    : "Cadastre uma tarefa para começar seu fluxo de produtividade."
              }
            />
          }
        />
      </View>
      <AppDialog
        visible={Boolean(taskPendingDelete)}
        title="Confirmar exclusão"
        message={`A tarefa "${taskPendingDelete?.title ?? ""}" será removida permanentemente.`}
        variant="danger"
        onDismiss={() => setTaskPendingDelete(null)}
        actions={[
          {
            label: "Cancelar",
            variant: "secondary",
            onPress: () => setTaskPendingDelete(null),
          },
          {
            label: "Excluir",
            variant: "danger",
            onPress: () => {
              void handleDelete();
            },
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
    flex: 1,
    padding: 16,
    gap: 12,
  },
  actionsRow: {
    alignItems: "flex-start",
    marginTop: 4,
  },
  listContent: {
    paddingBottom: 110,
    gap: 10,
    paddingTop: 4,
  },
  summaryCard: {
    borderRadius: 24,
    padding: 14,
    gap: 10,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
  },
  sectionSubtitle: {
    fontSize: 13,
    lineHeight: 18,
  },
  summaryRow: {
    flexDirection: "row",
    gap: 8,
  },
  summaryPill: {
    flex: 1,
    borderRadius: 16,
    paddingVertical: 10,
    paddingHorizontal: 10,
    gap: 2,
  },
  summaryLabel: {
    fontSize: 12,
    fontWeight: "600",
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: "800",
    lineHeight: 22,
  },
  filterHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  filterTitle: {
    fontSize: 16,
    fontWeight: "800",
  },
  filterCount: {
    fontSize: 12,
    fontWeight: "600",
  },
  errorCard: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 12,
    gap: 8,
  },
});
