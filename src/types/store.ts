export type ProductBadge = 'Destacado' | 'Novedad' | 'Oferta';

export type CategoryName =
  | 'Camisetas'
  | 'Sudaderas'
  | 'Chándals'
  | 'Chaquetas'
  | 'Pantalones'
  | 'Bolsos y complementos'
  | 'Colección hombre'
  | 'Colección niño';

export interface Product {
  id: string;
  name: string;
  category: CategoryName;
  collection: CategoryName;
  badge: ProductBadge;
  description: string;
  image: string;
  price: string;
  sizes: string[];
  stock: string;
}

export interface ProductSelection {
  size: string;
  qty: number;
}

export interface CartItem {
  id: string;
  name: string;
  image: string;
  price: string;
  size: string;
  qty: number;
}

export interface UserAccount {
  name: string;
  email: string;
}

export interface OrderRecord {
  orderNumber: string;
  date: string;
  customerName: string;
  address: string;
  paymentMethod: 'Tarjeta' | 'Bizum' | 'Transferencia';
  items: CartItem[];
  totalLabel: string;
}
