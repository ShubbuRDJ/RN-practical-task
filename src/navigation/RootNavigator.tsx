import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabNavigator from './TabNavigator';

export type RootStackParamList = {
  RootTabs: undefined;
  UserDetails: { id: string };  // deep link param
  Auth: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator>
      {/* In a real app you might conditionally show Auth or Tabs based on token */}
      <Stack.Screen name="RootTabs" component={TabNavigator} options={{ headerShown: false }} />
    </Stack.Navigator>
  );
}
