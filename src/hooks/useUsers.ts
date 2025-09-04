// src/hooks/useUsers.ts
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNetworkStatus } from './useNetworkStatus';

const KEY = 'CACHED_USERS_V1';

export type ApiUser = { id: number; name: string; email: string };

export function useUsers() {
  const [users, setUsers] = useState<ApiUser[]>([]);
  const [loading, setLoading] = useState(true);
  const isConnected = useNetworkStatus();

  useEffect(() => {
    let active = true;

    async function loadUsers() {
      setLoading(true);

      if (isConnected) {
        try {
          const res = await fetch('https://jsonplaceholder.typicode.com/users');
          const json = (await res.json()) as ApiUser[];

          await AsyncStorage.setItem(
            KEY,
            JSON.stringify({ at: Date.now(), data: json })
          );

          if (active) setUsers(json);
        } catch {
          const cached = await AsyncStorage.getItem(KEY);
          if (cached && active) {
            const { data } = JSON.parse(cached);
            setUsers(data as ApiUser[]);
          }
        }
      } else {
        const cached = await AsyncStorage.getItem(KEY);
        if (cached && active) {
          const { data } = JSON.parse(cached);
          setUsers(data as ApiUser[]);
        }
      }

      if (active) setLoading(false);
    }

    loadUsers();

    return () => {
      active = false;
    };
  }, [isConnected]);

  return { users, loading, isConnected };
}
