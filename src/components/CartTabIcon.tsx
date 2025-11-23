import React, { useMemo } from 'react';
import { View, Text } from 'react-native';
import { useCart } from '../context/CartContext';
import { styles } from '../styles/components/CartTabIcon.styles';
import { colors } from '../theme/colors';

interface CartTabIconProps {
  focused: boolean;
}

const CartTabIcon = ({ focused }: CartTabIconProps) => {
  const { getTotalItems } = useCart();
  const totalItems = useMemo(() => getTotalItems(), [getTotalItems]);
  
  const badgeText = useMemo(() => 
    totalItems > 99 ? '99+' : totalItems.toString(),
    [totalItems]
  );

  const iconColor = focused ? colors.primary : colors.secondary;

  return (
    <View style={styles.container}>
      <View style={styles.cartIcon}>
        {/* Cart Handle */}
        <View style={[styles.cartHandle, { 
          borderColor: iconColor,
          backgroundColor: focused ? iconColor : colors.transparent
        }]} />
        {/* Cart Basket */}
        <View style={[styles.cartBody, { 
          borderColor: iconColor,
          backgroundColor: focused ? iconColor : colors.transparent
        }]} />
      </View>
      {totalItems > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badgeText}</Text>
        </View>
      )}
    </View>
  );
};

export default CartTabIcon;

