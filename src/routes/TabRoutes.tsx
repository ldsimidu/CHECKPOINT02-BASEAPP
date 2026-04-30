import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RouteProp, useRoute } from '@react-navigation/native';
import { House, ClipboardList, Cog } from 'lucide-react-native';

import { HomeScreen } from '../screens/home/HomeScreen';
import { SettingsScreen } from '../screens/settings/SettingsScreen';
import { RootStackParamList, TabParamList } from '../types/navigation';
import { TaskStackRoutes } from './TaskStackRoutes';
import { useTheme } from '../hooks/useTheme';

const Tab = createBottomTabNavigator<TabParamList>();
const HomeStack = createNativeStackNavigator();
const SettingsStack = createNativeStackNavigator();

function HomeStackRoutes(): React.JSX.Element {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="HomeMain" component={HomeScreen} />
    </HomeStack.Navigator>
  );
}

function SettingsStackRoutes(): React.JSX.Element {
  return (
    <SettingsStack.Navigator screenOptions={{ headerShown: false }}>
      <SettingsStack.Screen name="SettingsMain" component={SettingsScreen} />
    </SettingsStack.Navigator>
  );
}

export function TabRoutes(): React.JSX.Element {
  const route = useRoute<RouteProp<RootStackParamList, 'Tabs'>>();
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      initialRouteName={route.params?.initialTab ?? 'Home'}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.mutedText,
        // tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: 'transparent',
          borderRadius: 24,
          marginHorizontal: 16,
          marginBottom: 16,
          height: 72,
          paddingBottom: 10,
          paddingTop: 10,
          paddingHorizontal: 12,
          position: 'absolute',
          shadowColor: '#000',
          shadowOpacity: 0.12,
          shadowRadius: 16,
          shadowOffset: {
            width: 0,
            height: 8,
          },
          elevation: 12,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeStackRoutes}
        options={{
          tabBarIcon: ({ color, focused }) => (
            <House color={color} size={22} />
          ),
        }}
      />
      <Tab.Screen
        name="Tasks"
        component={TaskStackRoutes}
        options={{
          title: 'Tarefas',
          tabBarIcon: ({ color, focused }) => (
            <ClipboardList color={color} size={22} />
          ),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsStackRoutes}
        options={{
          title: 'Configurações',
          tabBarIcon: ({ color, focused }) => (
            <Cog color={color} size={22} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
