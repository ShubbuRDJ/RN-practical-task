import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import RootNavigator from './navigation/RootNavigator';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import { linking } from './navigation/linking';
import { ActivityIndicator, View } from 'react-native';
import { AuthProvider } from './context/AuthContext';

export default function App() {
  return (
    <Provider store={store}>
      <AuthProvider>
        <NavigationContainer
          linking={linking}
          fallback={
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <ActivityIndicator size="large" color="#007AFF" />
            </View>
          }
        >
          <RootNavigator />
        </NavigationContainer>
      </AuthProvider>
    </Provider>
  );
}
