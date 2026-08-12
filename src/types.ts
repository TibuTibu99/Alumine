export type NavigationPage = 'home' | 'products' | 'distribution' | 'contact';

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: 'Degreasers' | 'Floor Care' | 'Sanitizers' | 'Vehicle Wash' | 'Specialty Cleaners';
  size: '1 Gallon' | '5 Gallon Pail' | '55 Gallon Drum' | '275 Gallon Tote';
  price: number;
  stockStatus: 'In Stock' | 'Low Stock' | 'Out of Stock';
  stockCapacityPercent?: number;
  description: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface QuoteItem {
  product: Product;
  quantity: number;
}

export interface DistributionHub {
  id: string;
  name: string;
  location: string;
  activeUnits: number;
  status: 'Active' | 'Processing' | 'Maintenance';
  description: string;
  coordinates: { lat: number; lng: number };
  mapImage: string;
}

export interface RFQFormData {
  companyName: string;
  contactEmail: string;
  originHub: string;
  destinationZone: string;
  cargoSpecifications: string;
}

export interface ContactFormData {
  fullName: string;
  company: string;
  phone: string;
  subject: 'quote' | 'support' | 'partnership' | 'other';
  message: string;
}
