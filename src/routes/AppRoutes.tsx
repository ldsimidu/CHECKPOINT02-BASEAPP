import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';
import { LoginScreen } from '../screens/login/LoginScreen';
import { RootStackParamList } from '../types/navigation';
import { TabRoutes } from './TabRoutes';

const RootStack = createNativeStackNavigator<RootStackParamList>();

export function AppRoutes(): React.JSX.Element {
  const { user, isLoadingAuth } = useAuth();
  const { colors } = useTheme();

  if (isLoadingAuth) {
    return (
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colors.background,
        }}
      >
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  return (
    <RootStack.Navigator screenOptions={{ headerShown: false }}>
      {!user ? (
        <RootStack.Screen name="Login" component={LoginScreen} />
      ) : (
        <RootStack.Screen
          name="Tabs"
          component={TabRoutes}
          initialParams={{ initialTab: user.role === 'admin' ? 'Settings' : 'Home' }}
        />
      )}
    </RootStack.Navigator>
  );
}
