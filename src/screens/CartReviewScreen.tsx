import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  ActivityIndicator
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useCart } from '../context/CartContext';
import { mockAPI } from '../data/mockData';
import type { RootStackParamList } from '../types';
import { styles } from '../styles/screens/CartReviewScreen.styles';
import { colors } from '../theme/colors';

type CartReviewScreenNavigationProp = StackNavigationProp<RootStackParamList, 'CartReview'>;

interface CartReviewScreenProps {
  navigation: CartReviewScreenNavigationProp;
}

const PAYMENT_METHODS = ['Cash on Delivery'] as const;

const CartReviewScreen = ({ navigation }: CartReviewScreenProps) => {
  const {
    cartItems,
    getSubtotal,
    getTax,
    getTotal,
    clearCart
  } = useCart();
  
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>(PAYMENT_METHODS[0]);
  const [placingOrder, setPlacingOrder] = useState<boolean>(false);

  const handlePlaceOrder = useCallback(async (): Promise<void> => {
    setPlacingOrder(true);
    
    try {
      const orderData = {
        items: cartItems,
        subtotal: getSubtotal(),
        tax: getTax(),
        total: getTotal(),
        paymentMethod: selectedPaymentMethod,
      };

      const response = await mockAPI.placeOrder(orderData);
      
      if (response.success) {
        clearCart();
        navigation.replace('Confirmation', { orderId: response.data.orderId });
      }
    } catch (error) {
      console.error('Error placing order:', error);
      setPlacingOrder(false);
    }
  }, [cartItems, getSubtotal, getTax, getTotal, selectedPaymentMethod, clearCart, navigation]);

  const handlePaymentMethodSelect = useCallback((method: string): void => {
    setSelectedPaymentMethod(method);
  }, []);

  const subtotal = useMemo(() => getSubtotal(), [getSubtotal]);
  const tax = useMemo(() => getTax(), [getTax]);
  const total = useMemo(() => getTotal(), [getTotal]);

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Items</Text>
          {cartItems.map((item) => (
            <View key={item.id} style={styles.orderItem}>
              <Image source={{ uri: item.images[0] }} style={styles.orderItemImage} />
              <View style={styles.orderItemInfo}>
                <Text style={styles.orderItemName} numberOfLines={2}>
                  {item.name}
                </Text>
                <Text style={styles.orderItemDetails}>
                  Qty: {item.quantity} × ₹{item.price.toFixed(2)}
                </Text>
              </View>
              <Text style={styles.orderItemTotal}>
                ₹{(item.price * item.quantity).toFixed(2)}
              </Text>
            </View>
          ))}
        </View>

        {/* Payment Method */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          <View style={styles.paymentContainer}>
            {PAYMENT_METHODS.map((method) => (
              <TouchableOpacity
                key={method}
                style={[
                  styles.paymentOption,
                  selectedPaymentMethod === method && styles.paymentOptionSelected
                ]}
                onPress={() => handlePaymentMethodSelect(method)}
              >
                <View style={styles.paymentRadio}>
                  {selectedPaymentMethod === method && (
                    <View style={styles.paymentRadioSelected} />
                  )}
                </View>
                <Text
                  style={[
                    styles.paymentText,
                    selectedPaymentMethod === method && styles.paymentTextSelected
                  ]}
                >
                  {method}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Order Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          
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

      {/* Place Order Button */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity
          style={[styles.placeOrderButton, placingOrder && styles.placeOrderButtonDisabled]}
          onPress={handlePlaceOrder}
          disabled={placingOrder}
          activeOpacity={0.8}
        >
          {placingOrder ? (
            <ActivityIndicator color={colors.textWhite} />
          ) : (
            <Text style={styles.placeOrderButtonText}>Place Order</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CartReviewScreen;

