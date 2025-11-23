import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

export const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  scrollView: {
    marginHorizontal: 16,
  },
  scrollViewContent: {
    paddingRight: 16,
  },
  banner: {
    height: 180,
    borderRadius: 12,
    overflow: 'hidden',
    marginRight: 16,
    position: 'relative',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  bannerOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.overlay,
    padding: 16,
  },
  bannerContent: {
    padding: 0,
  },
  bannerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.textWhite,
    marginBottom: 4,
  },
  bannerSubtitle: {
    fontSize: 14,
    color: colors.textWhite,
    opacity: 0.9,
  },
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
    gap: 6,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.border,
  },
  activeIndicator: {
    backgroundColor: colors.primary,
    width: 24,
  },
});

