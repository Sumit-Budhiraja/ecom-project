import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  Dimensions,
  NativeSyntheticEvent,
  NativeScrollEvent
} from 'react-native';
import type { BannerCarouselProps } from '../types';
import { styles } from '../styles/components/BannerCarousel.styles';

const { width } = Dimensions.get('window');
const SCROLL_VIEW_MARGIN = 16;
const BANNER_MARGIN = 16;
const BANNER_WIDTH = width - (SCROLL_VIEW_MARGIN * 2);
const SNAP_INTERVAL = BANNER_WIDTH + BANNER_MARGIN;

const BannerCarousel = ({ banners }: BannerCarouselProps) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const calculateActiveIndex = useCallback((scrollPosition: number): number => {
    return Math.round(scrollPosition / SNAP_INTERVAL);
  }, []);

  const handleScroll = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>): void => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = calculateActiveIndex(scrollPosition);
    setActiveIndex(index);
  }, [calculateActiveIndex]);

  const handleMomentumScrollEnd = useCallback((event: NativeSyntheticEvent<NativeScrollEvent>): void => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = calculateActiveIndex(scrollPosition);
    setActiveIndex(index);
  }, [calculateActiveIndex]);

  const bannerWidthStyle = useMemo(() => ({ width: BANNER_WIDTH }), []);

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        scrollEventThrottle={16}
        snapToInterval={SNAP_INTERVAL}
        snapToAlignment="start"
        decelerationRate="fast"
        style={styles.scrollView}
        contentContainerStyle={styles.scrollViewContent}
      >
        {banners.map((banner) => (
          <View key={banner.id} style={[styles.banner, bannerWidthStyle]}>
            <Image source={{ uri: banner.image }} style={styles.bannerImage} />
            <View style={styles.bannerOverlay}>
              <View style={styles.bannerContent}>
                <Text style={styles.bannerTitle}>{banner.title}</Text>
                <Text style={styles.bannerSubtitle}>{banner.subtitle}</Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
      
      <View style={styles.indicatorContainer}>
        {banners.map((_, index) => (
          <View
            key={index}
            style={[
              styles.indicator,
              activeIndex === index && styles.activeIndicator
            ]}
          />
        ))}
      </View>
    </View>
  );
};

export default BannerCarousel;

