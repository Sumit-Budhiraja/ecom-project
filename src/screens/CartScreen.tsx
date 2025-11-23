import React, { useCallback, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image
} from 'react-native';
import { CompositeNavigationProp } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { StackNavigationProp } from '@react-navigation/stack';
import { useCart } from '../context/CartContext';
import type { RootStackParamList, TabParamList } from '../types';
import { styles } from '../styles/screens/CartScreen.styles';

type CartScreenNavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<TabParamList, 'Cart'>,
  StackNavigationProp<RootStackParamList>
>;

interface CartScreenProps {
  navigation: CartScreenNavigationProp;
}

const CartScreen = ({ navigation }: CartScreenProps) => {
  const {
    cartItems,
    incrementQuantity,
    decrementQuantity,
    removeFromCart,
    clearCart,
    getSubtotal,
    getTax,
    getTotal
  } = useCart();

  const handleCheckout = useCallback((): void => {
    navigation.navigate('CartReview');
  }, [navigation]);

  const handleGoHome = useCallback((): void => {
    navigation.navigate('Home');
  }, [navigation]);

  const handleIncrement = useCallback((productId: number): void => {
    incrementQuantity(productId);
  }, [incrementQuantity]);

  const handleDecrement = useCallback((productId: number): void => {
    decrementQuantity(productId);
  }, [decrementQuantity]);

  const handleRemove = useCallback((productId: number): void => {
    removeFromCart(productId);
  }, [removeFromCart]);

  const handleClearCart = useCallback((): void => {
    clearCart();
  }, [clearCart]);

  const handleItemPress = useCallback((productId: number): void => {
    navigation.navigate('ProductDetails', { productId });
  }, [navigation]);

  const subtotal = useMemo(() => getSubtotal(), [getSubtotal]);
  const tax = useMemo(() => getTax(), [getTax]);
  const total = useMemo(() => getTotal(), [getTotal]);

  if (cartItems.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>Your cart is empty</Text>
        <TouchableOpacity
          style={styles.shopButton}
          onPress={handleGoHome}
        >
          <Text style={styles.shopButtonText}>Start Shopping</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerText}>Shopping Cart</Text>
          <TouchableOpacity
            onPress={handleClearCart}
            activeOpacity={0.7}
          >
            <Text style={styles.clearCartLink}>Empty Cart</Text>
          </TouchableOpacity>
        </View>
        
        {cartItems.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.cartItem}
            onPress={() => handleItemPress(item.id)}
            activeOpacity={0.7}
          >
            <Image source={{ uri: item.images[0] }} style={styles.itemImage} />
            
            <View style={styles.itemInfo}>
              <Text style={styles.itemName} numberOfLines={2}>{item.name}</Text>
              <Text style={styles.itemPrice}>₹{item.price.toFixed(2)}</Text>
              
              <View style={styles.quantityControls}>
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={(e) => {
                    e.stopPropagation();
                    handleDecrement(item.id);
                  }}
                >
                  <Text style={styles.quantityButtonText}>-</Text>
                </TouchableOpacity>
                
                <Text style={styles.quantityText}>{item.quantity}</Text>
                
                <TouchableOpacity
                  style={styles.quantityButton}
                  onPress={(e) => {
                    e.stopPropagation();
                    handleIncrement(item.id);
                  }}
                >
                  <Text style={styles.quantityButtonText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.itemActions}>
              <Text style={styles.itemTotal}>
                ₹{(item.price * item.quantity).toFixed(2)}
              </Text>
              <TouchableOpacity
                style={styles.removeButton}
                onPress={(e) => {
                  e.stopPropagation();
                  handleRemove(item.id);
                }}
              >
                <Text style={styles.removeButtonText}>Remove</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}

        {/* Order Summary */}
        <View style={styles.summaryContainer}>
          <Text style={styles.summaryTitle}>Order Summary</Text>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>₹{subtotal.toFixed(2)}</Text>
          </View>
          
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Tax (10%)</Text>
            <Text style={styles.summaryValue}>₹{tax.toFixed(2)}</Text>
          </View>
          
          <View style={styles.divider} />
          
          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>₹{total.toFixed(2)}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Checkout Button */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={styles.checkoutButton}
          onPress={handleCheckout}
          activeOpacity={0.8}
        >
          <Text style={styles.checkoutButtonText}>Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CartScreen;

