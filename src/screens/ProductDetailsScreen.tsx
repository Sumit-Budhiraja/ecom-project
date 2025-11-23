import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent
} from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { mockAPI } from '../data/mockData';
import { useCart } from '../context/CartContext';
import type { RootStackParamList, Product } from '../types';
import { styles } from '../styles/screens/ProductDetailsScreen.styles';
import { colors } from '../theme/colors';

type ProductDetailsScreenProps = StackScreenProps<RootStackParamList, 'ProductDetails'>;

const ProductDetailsScreen = ({ route, navigation }: ProductDetailsScreenProps) => {
  const { productId } = route.params;
  const { addToCart, cartItems, incrementQuantity, decrementQuantity } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(1);
  
  const screenWidth = useMemo(() => Dimensions.get('window').width, []);
  
  const cartItem = useMemo(() => 
    cartItems.find(item => item.id === productId),
    [cartItems, productId]
  );
  
  const cartQuantity = useMemo(() => cartItem?.quantity || 0, [cartItem]);

  const loadProduct = useCallback(async (): Promise<void> => {
    try {
      setLoading(true);
      const response = await mockAPI.getProductById(productId);
      if (response.success && response.data) {
        setProduct(response.data);
      } else {
        setProduct(null);
      }
    } catch (error) {
      console.error('Error loading product:', error);
      setProduct(null);
    } finally {
      setLoading(false);
    }
  }, [productId]);

  useEffect(() => {
    loadProduct();
  }, [loadProduct]);

  const handleAddToCart = useCallback((): void => {
    if (product) {
      addToCart(product, quantity);
      setQuantity(1);
    }
  }, [product, quantity, addToCart]);

  const handleAddMoreToCart = useCallback((): void => {
    if (product) {
      addToCart(product, quantity);
      setQuantity(1);
    }
  }, [product, quantity, addToCart]);

  const handleIncrementCart = useCallback((): void => {
    if (product) {
      if (cartItem) {
        incrementQuantity(product.id);
      } else {
        addToCart(product, 1);
      }
    }
  }, [product, cartItem, incrementQuantity, addToCart]);

  const handleDecrementCart = useCallback((): void => {
    if (product && cartItem) {
      decrementQuantity(product.id);
    }
  }, [product, cartItem, decrementQuantity]);

  const handleIncrement = useCallback((): void => {
    setQuantity(prev => prev + 1);
  }, []);

  const handleDecrement = useCallback((): void => {
    setQuantity(prev => (prev > 1 ? prev - 1 : 1));
  }, []);

  const handleImageScroll = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>): void => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / screenWidth);
    setCurrentImageIndex(index);
  }, [screenWidth]);

  const handleCartPress = useCallback((): void => {
    navigation.navigate('MainTabs', { screen: 'Cart' });
  }, [navigation]);

  const discount = useMemo(() => 
    product?.originalPrice
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0,
    [product?.originalPrice, product?.price]
  );

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Loading product...</Text>
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Product not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={handleImageScroll}
            scrollEventThrottle={16}
            style={styles.imageScrollView}
          >
            {product.images.map((image, index) => (
              <Image
                key={index}
                source={{ uri: image }}
                style={[styles.productImage, { width: screenWidth }]}
                onError={(error) => {
                  console.error(`Failed to load image ${index} for product ${product.id}:`, error);
                }}
              />
            ))}
          </ScrollView>
          
          {product.images.length > 1 && (
            <View style={styles.imageIndicatorContainer}>
              {product.images.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.imageIndicator,
                    currentImageIndex === index && styles.activeImageIndicator
                  ]}
                />
              ))}
            </View>
          )}
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.productName}>{product.name}</Text>
          
          <View style={styles.priceContainer}>
            <Text style={styles.price}>₹{product.price.toFixed(2)}</Text>
            {product.originalPrice && (
              <>
                <Text style={styles.originalPrice}>₹{product.originalPrice.toFixed(2)}</Text>
                {discount > 0 && (
                  <View style={styles.discountBadge}>
                    <Text style={styles.discountText}>{discount}% OFF</Text>
                  </View>
                )}
              </>
            )}
          </View>

          {product.tags && product.tags.length > 0 && (
            <View style={styles.tagsContainer}>
              {product.tags.map((tag, index) => (
                <View key={index} style={styles.tag}>
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>
          )}

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{product.description}</Text>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Quantity</Text>
          <View style={styles.quantityContainer}>
            <TouchableOpacity
              style={[styles.quantityButton, quantity === 1 && styles.quantityButtonDisabled]}
              onPress={handleDecrement}
              disabled={quantity === 1}
            >
              <Text style={styles.quantityButtonText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.quantityText}>{quantity}</Text>
            <TouchableOpacity style={styles.quantityButton} onPress={handleIncrement}>
              <Text style={styles.quantityButtonText}>+</Text>
            </TouchableOpacity>
          </View>

          {cartQuantity > 0 && (
            <>
              <View style={styles.divider} />
              <View style={styles.cartInfoRow}>
                <Text style={styles.cartInfoText}>{cartQuantity} already in cart</Text>
                <TouchableOpacity
                  style={styles.addMoreButton}
                  onPress={handleAddMoreToCart}
                  activeOpacity={0.8}
                >
                  <Text style={styles.addMoreButtonText}>Add {quantity} More</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>
      </ScrollView>

      <View style={styles.bottomContainer}>
        {cartQuantity > 0 ? (
          <View style={styles.cartActionContainer}>
            <TouchableOpacity
              style={[styles.cartActionButton, cartQuantity === 1 && styles.cartActionButtonDisabled]}
              onPress={handleDecrementCart}
              disabled={cartQuantity === 1}
              activeOpacity={0.8}
            >
              <Text style={styles.cartActionButtonText}>-</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.cartActionCenter}
              onPress={handleCartPress}
              activeOpacity={0.8}
            >
              <View style={styles.cartActionInfo}>
                <Text style={styles.cartActionQuantity}>{cartQuantity} in Cart</Text>
                <Text style={styles.cartActionLabel}>Tap to view cart</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.cartActionButton}
              onPress={handleIncrementCart}
              activeOpacity={0.8}
            >
              <Text style={styles.cartActionButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.addToCartButton}
            onPress={handleAddToCart}
            activeOpacity={0.8}
          >
            <Text style={styles.addToCartText}>Add to Cart</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default ProductDetailsScreen;

