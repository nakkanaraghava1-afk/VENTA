export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  display_order: number;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  compare_at_price: number | null;
  image_url: string | null;
  gallery: string[] | null;
  sizes: string[];
  colors: string[] | null;
  stock: number;
  category_id: string | null;
  is_best_seller: boolean;
  is_active: boolean;
  rating: number;
  created_at: string;
};

export type Review = {
  id: string;
  product_id: string;
  name: string;
  rating: number;
  title: string | null;
  body: string | null;
  approved: boolean;
  created_at: string;
};

export type OrderStatus =
  | 'placed'
  | 'confirmed'
  | 'shipped'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled';

export type Order = {
  id: string;
  order_number: string;
  customer_name: string;
  email: string | null;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  notes: string | null;
  payment_method: 'online' | 'cod';
  total: number;
  status: OrderStatus;
  created_at: string;
};

export type OrderItem = {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name: string;
  size: string | null;
  qty: number;
  price: number;
  image_url: string | null;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  message: string;
  created_at: string;
};

export type CartItem = {
  product_id: string;
  name: string;
  slug: string;
  price: number;
  image_url: string | null;
  size: string;
  qty: number;
  stock: number;
};
