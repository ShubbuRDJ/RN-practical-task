import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, TouchableOpacity } from 'react-native';
import { fetchUsers, ApiUser } from '../../services/users';
import { useNavigation } from '@react-navigation/native';

export default function UsersScreen() {
  const [users, setUsers] = useState<ApiUser[]>([]);
  const nav = useNavigation<any>();

  useEffect(() => {
    (async () => setUsers(await fetchUsers()))();
  }, []);

  return (
    <FlatList
      data={users}
      keyExtractor={(u) => String(u.id)}
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={() => nav.navigate('UserDetails', { id: String(item.id) })}
          style={{ padding: 16, borderBottomWidth: 0.5 }}
        >
          <Text style={{ fontWeight: '600' }}>{item.name}</Text>
          <Text>{item.email}</Text>
        </TouchableOpacity>
      )}
      ListEmptyComponent={
        <View style={{ padding: 16 }}>
          <Text>No users (try again with internet)</Text>
        </View>
      }
    />
  );
}
