import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabNavigator from './TabNavigator';
import UserDetailsScreen from '../screens/users/UserDetailsScreen';

export type RootStackParamList = {
  RootTabs: undefined;
  UserDetails: { id: string };
  Auth: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="RootTabs" component={TabNavigator} options={{ headerShown: false }} />
      <Stack.Screen name="UserDetails" component={UserDetailsScreen} />
    </Stack.Navigator>
  );
}
