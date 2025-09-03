import React, { useMemo, useState, useCallback } from 'react';
import { View, FlatList, Text, Button, ListRenderItemInfo } from 'react-native';
import { generateMock, MockItem } from '../../utils/generateMock';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart, selectCartItems } from '../../redux/slices/cartSlice';

const ROW_HEIGHT = 56;
const PAGE_SIZE = 250;

export default function ProductsScreen() {
  const all = useMemo(() => generateMock(5000), []);
  const [visible, setVisible] = useState(all.slice(0, PAGE_SIZE));
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);

  const loadMore = useCallback(() => {
    if (visible.length >= all.length) return;
    const next = all.slice(0, Math.min(visible.length + PAGE_SIZE, all.length));
    setVisible(next);
  }, [visible.length, all]);

  const renderItem = ({ item }: ListRenderItemInfo<MockItem>) => {
    const isInCart = items.some((cartItem) => cartItem.id === item.id);

    return (
      <View
        style={{
          height: ROW_HEIGHT,
          paddingHorizontal: 16,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottomWidth: 0.5,
        }}
      >
        <Text>{item.title}</Text>
        <Button
          title={isInCart ? 'Remove' : 'Add'}
          onPress={() =>
            isInCart
              ? dispatch(removeFromCart(item.id))
              : dispatch(addToCart({ id: item.id, title: item.title }))
          }
        />
      </View>
    );
  };

  console.log(items);

  return (
    <FlatList
      data={visible}
      keyExtractor={(i) => i.id}
      renderItem={renderItem}
      getItemLayout={(_, index) => ({
        length: ROW_HEIGHT,
        offset: ROW_HEIGHT * index,
        index,
      })}
      initialNumToRender={50}
      maxToRenderPerBatch={50}
      windowSize={10}
      removeClippedSubviews
      onEndReachedThreshold={0.5}
      onEndReached={loadMore}
    />
  );
}
