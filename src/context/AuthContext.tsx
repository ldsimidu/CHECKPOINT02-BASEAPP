import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { User } from '../types/user';

interface AuthContextValue {
  user: Omit<User, 'password'> | null;
  isLoadingAuth: boolean;
  login: (username: string, password: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => Promise<void>;
}

const AUTH_STORAGE_KEY = '@taskflow/auth_user';

const users: User[] = [
  {
    id: 1,
    username: 'admin',
    password: '123',
    role: 'admin',
    name: 'Administrador',
  },
  {
    id: 2,
    username: 'user',
    password: '123',
    role: 'user',
    name: 'Usuário Comum',
  },
];

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }): React.JSX.Element {
  const [user, setUser] = useState<Omit<User, 'password'> | null>(null);
  const [isLoadingAuth, setIsLoadingAuth] = useState<boolean>(true);

  useEffect(() => {
    let mounted = true;

    async function bootstrapAuth(): Promise<void> {
      try {
        const saved = await AsyncStorage.getItem(AUTH_STORAGE_KEY);
        if (!saved) {
          return;
        }

        const parsed = JSON.parse(saved) as Omit<User, 'password'>;
        if (mounted) {
          setUser(parsed);
        }
      } finally {
        if (mounted) {
          setIsLoadingAuth(false);
        }
      }
    }

    bootstrapAuth();

    return () => {
      mounted = false;
    };
  }, []);

  const login = useCallback(async (username: string, password: string) => {
    const found = users.find(
      (item) => item.username.toLowerCase() === username.toLowerCase().trim() && item.password === password,
    );

    if (!found) {
      return { success: false, message: 'Credenciais inválidas.' };
    }

    const payload: Omit<User, 'password'> = {
      id: found.id,
      username: found.username,
      role: found.role,
      name: found.name,
    };

    setUser(payload);
    await AsyncStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(payload));

    return { success: true };
  }, []);

  const logout = useCallback(async () => {
    setUser(null);
    await AsyncStorage.removeItem(AUTH_STORAGE_KEY);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isLoadingAuth,
      login,
      logout,
    }),
    [isLoadingAuth, login, logout, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext deve ser usado dentro de AuthProvider.');
  }
  return context;
}
