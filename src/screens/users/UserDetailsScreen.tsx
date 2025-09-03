import React from 'react';
import { View, Text } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';

type Params = { id: string };

export default function UserDetailsScreen() {
  const route = useRoute<RouteProp<Record<string, Params>, string>>();
  const id = route.params?.id;

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 18, fontWeight: '700' }}>User Details</Text>
      <Text>ID: {id}</Text>
      <Text>(Load details by ID if needed)</Text>
    </View>
  );
}
