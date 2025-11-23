export const colors = {
  primary: '#007AFF',
  primaryDark: '#0051D5',
  primaryLight: '#E8F8F7',
  
  secondary: '#8E8E93',
  secondaryLight: '#F2F2F7',
  
  success: '#4CAF50',
  error: '#FF3B30',
  warning: '#FF9500',
  
  background: '#F2F2F7',
  backgroundLight: '#F5F5F5',
  backgroundGray: '#F9F9F9',
  white: '#FFFFFF',
  black: '#000000',
  
  text: '#000000',
  textSecondary: '#666',
  textTertiary: '#999',
  textDark: '#333',
  textLight: '#6D6D70',
  textWhite: '#FFFFFF',
  
  border: '#E0E0E0',
  borderLight: '#F0F0F0',
  
  tagBackground: '#E8F5E9',
  tagText: '#4CAF50',
  tagBackgroundGray: '#F2F2F7',
  tagTextGray: '#6D6D70',
  errorBackground: '#FFE5E5',
  
  bannerRed: '#FF6B6B',
  bannerTeal: '#4ECDC4',
  bannerGreen: '#95E1D3',
  
  shadow: '#000',
  shadowPrimary: '#007AFF',
  
  overlay: 'rgba(0,0,0,0.5)',
  overlayLight: 'rgba(255,255,255,0.5)',
  overlayWhite: 'rgba(255, 255, 255, 0.3)',
  overlayWhiteLight: 'rgba(255, 255, 255, 0.15)',
  overlayWhiteText: 'rgba(255, 255, 255, 0.8)',
  
  transparent: 'transparent',
} as const;

export type Colors = typeof colors;

