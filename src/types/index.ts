export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  images: string[];
  description: string;
  category: string;
  tags?: string[];
  inStock: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Banner {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  color: string;
}

export interface OrderData {
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod: string;
}

export interface OrderResponse {
  orderId: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod: string;
  placedAt: string;
}

export interface APIResponse<T> {
  success: boolean;
  data: T;
}

export type RootStackParamList = {
  MainTabs: { screen?: keyof TabParamList } | undefined;
  ProductDetails: { productId: number };
  CartReview: undefined;
  Confirmation: { orderId: string };
};

export type TabParamList = {
  Home: undefined;
  Search: undefined;
  Cart: undefined;
};

export interface ProductCardProps {
  product: Product;
  onPress: (product: Product) => void;
}

export interface BannerCarouselProps {
  banners: Banner[];
}

export interface CartButtonProps {
  onPress: () => void;
}

