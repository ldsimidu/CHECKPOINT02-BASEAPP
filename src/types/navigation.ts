export type TaskStackParamList = {
  TaskList: undefined;
  TaskForm: { taskId?: string } | undefined;
  TaskDetail: { taskId: string };
};

export type HomeStackParamList = {
  HomeMain: undefined;
};

export type SettingsStackParamList = {
  SettingsMain: undefined;
};

export type TabParamList = {
  Home: undefined;
  Tasks: undefined;
  Settings: undefined;
};

export type RootStackParamList = {
  Login: undefined;
  Tabs: { initialTab?: keyof TabParamList } | undefined;
};
