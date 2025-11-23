import React, { useMemo } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useCart } from '../context/CartContext';
import type { CartButtonProps } from '../types';
import { styles } from '../styles/components/CartButton.styles';

const CartButton = ({ onPress }: CartButtonProps) => {
  const { getTotalItems } = useCart();
  const totalItems = useMemo(() => getTotalItems(), [getTotalItems]);

  if (totalItems === 0) return null;

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{totalItems}</Text>
      </View>
      <Text style={styles.text}>View Cart</Text>
    </TouchableOpacity>
  );
};

export default CartButton;

