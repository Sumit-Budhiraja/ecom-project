import React from 'react';
import { View } from 'react-native';
import { styles } from '../styles/components/TabIcons.styles';
import { colors } from '../theme/colors';

export const HomeIcon = ({ focused }: { focused: boolean }) => {
  const iconColor = focused ? colors.primary : colors.secondary;
  
  return (
    <View style={styles.container}>
      <View style={[styles.homeRoof, { 
        borderLeftColor: colors.transparent,
        borderRightColor: colors.transparent,
        borderBottomColor: iconColor 
      }]} />
      <View style={[styles.homeBase, { 
        borderColor: iconColor,
        backgroundColor: focused ? iconColor : colors.transparent
      }]} />
    </View>
  );
};

export const SearchIcon = ({ focused }: { focused: boolean }) => {
  const iconColor = focused ? colors.primary : colors.secondary;
  
  return (
    <View style={styles.container}>
      <View style={[styles.searchCircle, { borderColor: iconColor }]} />
      <View style={[styles.searchHandle, { 
        backgroundColor: iconColor,
        transform: [{ rotate: '45deg' }]
      }]} />
    </View>
  );
};

