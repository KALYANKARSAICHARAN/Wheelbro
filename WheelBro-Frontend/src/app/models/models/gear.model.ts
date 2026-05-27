export interface Gear {
  id: number;
  name: string;
  brand: string;
  price: number;
  originalPrice: number;
  category: string;
  image: string;
  images: string[];
  specifications: { [key: string]: string };
  features: string[];
  description: string;
  inStock: boolean;
  stockQuantity: number;
  rating: number;
  warranty: string;
  size?: string[];
  color?: Array<{ name: string, hex: string }>;
}