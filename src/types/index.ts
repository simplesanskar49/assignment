export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  processingTime: string;
  price: number;
  rating: number;
  status: "Active" | "Inactive";
  imageUrl: string;
}

export interface StoreItem {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  vendor: string;
  imageUrl: string;
  description: string;
  colors: string[];
  sizes: string[];
  thumbnails: string[];
  category: string
}

export interface RecipientForm {
  email: string;
  name: string;
  company: string;
  addressLine1: string;
  addressLine2: string;
  country: string;
  zipCode: string;
  city: string;
  state: string;
}

export interface SendItemFilters {
  categories: string[];
  vendors: string[];
  priceRange: [number, number];
}

export type ProductTab = "All" | "Active" | "Inactive";
