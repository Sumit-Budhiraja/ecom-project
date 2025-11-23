import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

export const styles = StyleSheet.create({
  container: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    width: 24,
    height: 24,
  },
  cartIcon: {
    width: 18,
    height: 14,
    position: 'relative',
  },
  cartHandle: {
    width: 7,
    height: 5,
    borderTopLeftRadius: 2,
    borderTopRightRadius: 2,
    borderWidth: 2,
    borderColor: colors.secondary,
    borderBottomWidth: 0,
    position: 'absolute',
    top: 0,
    left: 3,
  },
  cartBody: {
    width: 18,
    height: 9,
    borderWidth: 2,
    borderColor: colors.secondary,
    borderRadius: 2,
    position: 'absolute',
    bottom: 0,
  },
  badge: {
    position: 'absolute',
    top: -6,
    right: -10,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.error,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  badgeText: {
    color: colors.textWhite,
    fontSize: 10,
    fontWeight: '700',
  },
});

