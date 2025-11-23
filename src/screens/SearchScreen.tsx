import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  ListRenderItem,
  TouchableOpacity,
  Image
} from 'react-native';
import { CompositeNavigationProp, useFocusEffect } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { StackNavigationProp } from '@react-navigation/stack';
import { mockAPI } from '../data/mockData';
import ProductCard from '../components/ProductCard';
import type { RootStackParamList, TabParamList, Product } from '../types';
import { styles } from '../styles/screens/SearchScreen.styles';
import { colors } from '../theme/colors';

type SearchScreenNavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<TabParamList, 'Search'>,
  StackNavigationProp<RootStackParamList>
>;

interface SearchScreenProps {
  navigation: SearchScreenNavigationProp;
}

const SearchScreen = ({ navigation }: SearchScreenProps) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [hasSearched, setHasSearched] = useState<boolean>(false);

  const performSearch = useCallback(async (query: string): Promise<void> => {
    if (!query.trim()) {
      setResults([]);
      setHasSearched(false);
      return;
    }

    setLoading(true);
    setHasSearched(true);
    try {
      const response = await mockAPI.searchProducts(query);
      if (response.success) {
        setResults(response.data);
      }
    } catch (error) {
      console.error('Error searching products:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      performSearch(searchQuery);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchQuery, performSearch]);

  useFocusEffect(
    useCallback(() => {
      return () => {
        setSearchQuery('');
        setResults([]);
        setHasSearched(false);
      };
    }, [])
  );

  const handleProductPress = useCallback((product: Product): void => {
    navigation.navigate('ProductDetails', { productId: product.id });
  }, [navigation]);

  const renderProduct: ListRenderItem<Product> = useCallback(({ item }) => (
    <View style={styles.listItem}>
      <TouchableOpacity
        style={styles.listItemContainer}
        onPress={() => handleProductPress(item)}
        activeOpacity={0.8}
      >
        <Image
          source={{ uri: item.images[0] }}
          style={styles.listItemImage}
        />
        <View style={styles.listItemInfo}>
          <Text style={styles.listItemName} numberOfLines={2}>{item.name}</Text>
          <View style={styles.listItemPriceContainer}>
            <Text style={styles.listItemPrice}>₹{item.price.toFixed(2)}</Text>
            {item.originalPrice && (
              <Text style={styles.listItemOriginalPrice}>
                ₹{item.originalPrice.toFixed(2)}
              </Text>
            )}
          </View>
          {item.tags && item.tags.length > 0 && (
            <View style={styles.listItemTags}>
              {item.tags.slice(0, 2).map((tag, index) => (
                <View key={index} style={styles.listItemTag}>
                  <Text style={styles.listItemTagText}>{tag}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      </TouchableOpacity>
    </View>
  ), [handleProductPress]);

  const keyExtractor = useCallback((item: Product): string => item.id.toString(), []);

  const content = useMemo(() => {
    if (loading) {
      return (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.loadingText}>Searching...</Text>
        </View>
      );
    }

    if (hasSearched) {
      if (results.length > 0) {
        return (
          <FlatList
            data={results}
            renderItem={renderProduct}
            keyExtractor={keyExtractor}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
          />
        );
      } else {
        return (
          <View style={styles.centerContainer}>
            <Text style={styles.noResultsText}>No products found</Text>
            <Text style={styles.noResultsSubtext}>
              Try searching with different keywords
            </Text>
          </View>
        );
      }
    }

    return (
      <View style={styles.centerContainer}>
        <Text style={styles.placeholderText}>
          Start typing to search for products
        </Text>
      </View>
    );
  }, [loading, hasSearched, results, renderProduct, keyExtractor]);

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search for products..."
          placeholderTextColor={colors.textTertiary}
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoFocus
        />
      </View>
      {content}
    </View>
  );
};

export default SearchScreen;

