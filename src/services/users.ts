import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';

const KEY = 'CACHED_USERS_V1';

export type ApiUser = { id: number; name: string; email: string };

export async function fetchUsers(): Promise<ApiUser[]> {
  const url = 'https://jsonplaceholder.typicode.com/users';

  // Explicitly check internet connection
  const state = await NetInfo.fetch();

  if (!state.isConnected) {
    // Offline load cache
    const cached = await AsyncStorage.getItem(KEY);
    if (cached) {
      const { data } = JSON.parse(cached);
      return data as ApiUser[];
    }
    return []; // no cache available
  }

  // Online fetch fresh data and cache it
  try {
    const res = await fetch(url);
    const json = (await res.json()) as ApiUser[];

    await AsyncStorage.setItem(
      KEY,
      JSON.stringify({ at: Date.now(), data: json })
    );

    return json;
  } catch (e) {
    // If fetch fails unexpectedly, still try cached
    const cached = await AsyncStorage.getItem(KEY);
    if (cached) {
      const { data } = JSON.parse(cached);
      return data as ApiUser[];
    }
    return [];
  }
}

export async function getCachedUsers(): Promise<ApiUser[] | null> {
  const cached = await AsyncStorage.getItem(KEY);
  if (!cached) return null;
  return JSON.parse(cached).data;
}
