import type { Product, Banner, APIResponse, OrderData, OrderResponse } from '../types';
import { colors } from '../theme/colors';

export const banners: Banner[] = [
  {
    id: 1,
    title: "Summer Sale",
    subtitle: "Up to 50% off on selected items",
    image: "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=800",
    color: colors.bannerRed
  },
  {
    id: 2,
    title: "New Arrivals",
    subtitle: "Check out our latest collection",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800",
    color: colors.bannerTeal
  },
  {
    id: 3,
    title: "Free Delivery",
    subtitle: "On orders above ₹500",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800",
    color: colors.bannerGreen
  }
];

export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 79.99,
    originalPrice: 99.99,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800",
      "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800"
    ],
    description: "Premium wireless headphones with noise cancellation and 30-hour battery life.",
    category: "Electronics",
    tags: ["Free Delivery", "Selling Fast"],
    inStock: true
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 199.99,
    originalPrice: 249.99,
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
      "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=800"
    ],
    description: "Feature-rich smartwatch with health tracking and smartphone connectivity.",
    category: "Electronics",
    tags: ["Free Delivery"],
    inStock: true
  },
  {
    id: 3,
    name: "Running Shoes",
    price: 89.99,
    originalPrice: 119.99,
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800"
    ],
    description: "Comfortable running shoes with advanced cushioning technology.",
    category: "Fashion",
    tags: ["Selling Fast"],
    inStock: true
  },
  {
    id: 4,
    name: "Leather Backpack",
    price: 129.99,
    originalPrice: 159.99,
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800"
    ],
    description: "Stylish leather backpack perfect for work and travel.",
    category: "Fashion",
    tags: ["Free Delivery"],
    inStock: true
  },
  {
    id: 5,
    name: "Coffee Maker",
    price: 149.99,
    originalPrice: 199.99,
    images: [
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800",
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800"
    ],
    description: "Programmable coffee maker with thermal carafe.",
    category: "Home",
    tags: ["Selling Fast"],
    inStock: true
  },
  {
    id: 6,
    name: "Yoga Mat",
    price: 34.99,
    originalPrice: 49.99,
    images: [
      "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=800",
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800"
    ],
    description: "Premium non-slip yoga mat with carrying strap.",
    category: "Fitness",
    tags: ["Free Delivery", "Selling Fast"],
    inStock: true
  },
  {
    id: 7,
    name: "Bluetooth Speaker",
    price: 59.99,
    originalPrice: 79.99,
    images: [
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800",
      "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800"
    ],
    description: "Portable Bluetooth speaker with 360-degree sound.",
    category: "Electronics",
    tags: ["Free Delivery"],
    inStock: true
  },
  {
    id: 8,
    name: "Desk Lamp",
    price: 44.99,
    originalPrice: 59.99,
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800"
    ],
    description: "LED desk lamp with adjustable brightness and color temperature.",
    category: "Home",
    tags: ["Selling Fast"],
    inStock: true
  }
];

export const mockAPI = {
  delay: (ms: number = 1000): Promise<void> => 
    new Promise(resolve => setTimeout(resolve, ms)),

  getProducts: async (): Promise<APIResponse<Product[]>> => {
    await mockAPI.delay(800);
    return { success: true, data: products };
  },

  searchProducts: async (query: string): Promise<APIResponse<Product[]>> => {
    await mockAPI.delay(600);
    const filtered = products.filter(product =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase())
    );
    return { success: true, data: filtered };
  },

  getProductById: async (id: number): Promise<APIResponse<Product | null>> => {
    await mockAPI.delay(500);
    const product = products.find(p => p.id === id) || null;
    return { success: !!product, data: product };
  },

  placeOrder: async (orderData: OrderData): Promise<APIResponse<OrderResponse>> => {
    await mockAPI.delay(1500);
    return {
      success: true,
      data: {
        orderId: `ORD-${Date.now()}`,
        ...orderData,
        placedAt: new Date().toISOString()
      }
    };
  }
};

