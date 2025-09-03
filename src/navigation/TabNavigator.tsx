import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ProductsScreen from '../screens/products/ProductsScreen';
import CartScreen from '../screens/products/CartScreen';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../redux/slices/cartSlice';
import Ionicons from '@expo/vector-icons/Ionicons';
import UsersScreen from '../screens/users/UsersScreen';

export type TabParamList = {
  Products: undefined;
  Cart: undefined;
  Users: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

export default function TabNavigator() {
  const count = useSelector(selectCartCount);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: true,
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === 'Products') {
            iconName = 'list';
          } else if (route.name === 'Cart') {
            iconName = 'cart';
          } else if (route.name === 'Users') {
            iconName = 'person';
          } else {
            iconName = 'ellipse';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarShowLabel:false,
        tabBarPressColor: 'transparent',
      })}
    >
      <Tab.Screen name="Products" component={ProductsScreen} />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{ tabBarBadge: count > 0 ? count : undefined }}
      />
      <Tab.Screen name="Users" component={UsersScreen} />
    </Tab.Navigator>
  );
}
