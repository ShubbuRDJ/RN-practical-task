import * as Linking from 'expo-linking';
import { LinkingOptions } from '@react-navigation/native';

export const linking: LinkingOptions<ReactNavigation.RootParamList> = {
  prefixes: [Linking.createURL('/'), 'myapp://'],
  config: {
    screens: {
      RootTabs: {
        screens: {
          Products: 'products',
          Cart: 'cart',
          Users: 'users'
        }
      },
      UserDetails: 'user/:id',
      Auth: 'auth'
    }
  }
};
