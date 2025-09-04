import React from 'react';
import { View, FlatList, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useUsers } from '../../hooks/useUsers';

export default function UsersScreen() {
  const { users, loading, isConnected } = useUsers();
  const nav = useNavigation<any>();

  console.log('Network status:', isConnected);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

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
