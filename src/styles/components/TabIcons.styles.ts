import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

export const styles = StyleSheet.create({
  container: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  homeRoof: {
    width: 0,
    height: 0,
    borderLeftWidth: 7,
    borderRightWidth: 7,
    borderBottomWidth: 5,
    borderLeftColor: colors.transparent,
    borderRightColor: colors.transparent,
    position: 'absolute',
    top: 5,
  },
  homeBase: {
    width: 10,
    height: 7,
    borderWidth: 2,
    borderRadius: 1,
    position: 'absolute',
    bottom: 5,
  },
  searchCircle: {
    width: 11,
    height: 11,
    borderRadius: 5.5,
    borderWidth: 2,
    position: 'absolute',
    top: 3,
    left: 3,
  },
  searchHandle: {
    width: 5,
    height: 2,
    borderRadius: 1,
    position: 'absolute',
    bottom: 4,
    right: 3,
  },
});

