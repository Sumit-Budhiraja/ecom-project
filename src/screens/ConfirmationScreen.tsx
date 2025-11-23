import React, { useCallback } from 'react';
import {
  View,
  Text,
  TouchableOpacity
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../types';
import { styles } from '../styles/screens/ConfirmationScreen.styles';

type ConfirmationScreenRouteProp = RouteProp<RootStackParamList, 'Confirmation'>;
type ConfirmationScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Confirmation'>;

interface ConfirmationScreenProps {
  route: ConfirmationScreenRouteProp;
  navigation: ConfirmationScreenNavigationProp;
}

const ConfirmationScreen = ({ route, navigation }: ConfirmationScreenProps) => {
  const { orderId } = route.params;

  const handleGoHome = useCallback((): void => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'MainTabs' }],
    });
  }, [navigation]);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Success Icon */}
        <View style={styles.iconContainer}>
          <View style={styles.iconCircle}>
            <Text style={styles.checkmark}>✓</Text>
          </View>
        </View>

        {/* Success Message */}
        <Text style={styles.title}>Order Placed Successfully!</Text>
        <Text style={styles.message}>
          Thank you for your purchase. Your order has been confirmed and will be processed shortly.
        </Text>

        {orderId && (
          <View style={styles.orderIdContainer}>
            <Text style={styles.orderIdLabel}>Order ID:</Text>
            <Text style={styles.orderId}>{orderId}</Text>
          </View>
        )}

        {/* Go Home Button */}
        <TouchableOpacity
          style={styles.homeButton}
          onPress={handleGoHome}
          activeOpacity={0.8}
        >
          <Text style={styles.homeButtonText}>Continue Shopping</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ConfirmationScreen;

