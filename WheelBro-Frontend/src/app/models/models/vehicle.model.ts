export interface Vehicle {
  id: number;
  name: string;
  brand: string;
  price: number;
  type: 'bike' | 'car';
  category: string;
  rating: number;
  image: string;
  gallery: string[];
  specs: { [key: string]: string };
  features: string[];
  description: string;
  cc?: string;
  brandLogo?: string;
  engine?: string;
  power?: string;
  mileage?: string;
  fuel?: string;
  transmission?: string;
  seating?: number | string;
  year?: number;
}