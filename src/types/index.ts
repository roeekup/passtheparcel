export type ProductCategory = 'off-the-shelf' | 'customized' | 'surprise';
export type AudienceType = 'kids' | 'bachelor' | 'work' | 'all';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  audience: AudienceType[];
  price: number;
  originalPrice?: number;
  description: string;
  longDescription: string;
  emoji: string;
  colorScheme: string; // Tailwind gradient classes
  bgColor: string;
  badge?: string;
  badgeColor?: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  isNew?: boolean;
  isBestseller?: boolean;
  includes: string[];
  playerCount: string;
  ageRange?: string;
  customizationOptions?: CustomizationOption[];
  images: ProductImage[];
}

export interface ProductImage {
  emoji: string;
  bg: string;
  label: string;
}

export interface CustomizationOption {
  id: string;
  label: string;
  type: 'text' | 'select' | 'color';
  placeholder?: string;
  options?: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  customization?: Record<string, string>;
}

export interface CartState {
  items: CartItem[];
  addToCart: (product: Product, quantity?: number, customization?: Record<string, string>) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
  itemCount: number;
}

export interface ReviewType {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  audience: string;
}
