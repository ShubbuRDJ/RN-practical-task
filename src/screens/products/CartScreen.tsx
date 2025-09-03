import React from 'react';
import { View, Text, FlatList, Button } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { selectCartItems, removeFromCart, clearCart } from '../../redux/slices/cartSlice';

export default function CartScreen() {
  const items = useSelector(selectCartItems);
  const dispatch = useDispatch();

  return (
    <View style={{ flex: 1 }}>
      <View style={{ padding: 16, flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text style={{ fontSize: 18, fontWeight: '600' }}>Cart ({items.length})</Text>
        <Button title="Clear" onPress={() => dispatch(clearCart())} />
      </View>
      <FlatList
        data={items}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={{ padding: 16, borderBottomWidth: 0.5, flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text>{item.title}</Text>
            <Button title="Remove" onPress={() => dispatch(removeFromCart(item.id))} />
          </View>
        )}
      />
    </View>
  );
}
