export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  birthDate?: string;
  role: 'client' | 'admin';
  createdAt: string;
  totalOrders: number;
  totalSpent: number;
  loyaltyPoints: number;
}

export interface Order {
  id: string;
  userId: number;
  clientName: string;
  clientEmail: string;
  date: string;
  items: OrderItem[];
  total: number;
  status: 'processing' | 'shipped' | 'delivered' | 'cancelled';
}

export interface OrderItem {
  productId: number;
  productName: string;
  price: number;
  qty: number;
  size: string;
}

export interface Address {
  id: number;
  label: string;
  fullName: string;
  street: string;
  city: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
}
