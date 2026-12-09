export type MealSession = 'breakfast' | 'lunch' | 'dinner';

export type PageRoute = 'home' | MealSession;

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  veg: boolean;
  image: string;
  session: MealSession;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  session?: MealSession;
}

export interface MealSessionConfig {
  id: MealSession;
  title: string;
  navLabel: string;
  subtitle: string;
  hours: string;
  countSuffix: string;
  modalTitle: string;
  namePlaceholder: string;
  descPlaceholder: string;
  pricePlaceholder: string;
  vegFallbackImage: string;
  nonVegFallbackImage: string;
}
