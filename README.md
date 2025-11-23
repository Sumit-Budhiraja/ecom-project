# E-Commerce React Native App

A React Native e-commerce app built with TypeScript and Expo. Features product browsing, search, cart management, and order placement.

## Features

- **Home**: Banners carousel and products organized by category
- **Search**: Real-time search with debounced input (clears on navigation away)
- **Product Details**: Image slider, pricing, quantity selector, and cart management
- **Cart**: Manage items, adjust quantities, remove items, empty cart, and checkout
- **Review Order**: Order summary and payment method selection (Cash on Delivery)
- **Confirmation**: Order success screen with order ID

## Tech Stack

- React Native 0.72.6
- Expo ~49.0.0
- TypeScript 5.1.3
- React Navigation v6 (Stack + Bottom Tabs)
- React 18.2.0

## Getting Started

```bash
npm install
npm start
```

Then run `npm run ios` or `npm run android`, or scan the QR code with Expo Go.

Type check: `npm run type-check`

## Project Structure

```
src/
├── components/     # Reusable UI components
├── context/        # CartContext for global state
├── data/          # Mock data and API simulation
├── screens/       # All screen components
├── styles/        # Separated style files
├── theme/         # colors.ts - centralized colors
└── types/         # TypeScript definitions
```

## Key Files

- `App.tsx` - Root component with navigation setup
- `src/context/CartContext.tsx` - Cart state management
- `src/data/mockData.ts` - Mock products and API functions
- `src/theme/colors.ts` - All colors in one place (no hardcoded colors)
- `src/types/index.ts` - Type definitions

## Mock Data

The app uses mock data in `src/data/mockData.ts` with simulated API delays. The `mockAPI` object has:
- `getProducts()` - Returns all products
- `getProductById(id)` - Single product
- `searchProducts(query)` - Filtered products
- `placeOrder(data)` - Order placement

All functions return promises with delays to show loading states. Easy to swap with real APIs later.

## Notes

- Currency: Indian Rupees (₹) throughout
- All colors centralized in `colors.ts`
- Styles separated into dedicated files
- Components use plain arrow functions (no React.FC)
- React.memo only on ProductCard (used in lists)
- Cart state resets on app restart (can add AsyncStorage)
- Images from Unsplash for demo purposes
