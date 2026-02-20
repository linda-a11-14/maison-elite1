import { Injectable } from '@angular/core';
import { Order } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly mockOrders: Order[] = [
    {
      id: '#ME-2025-0214', userId: 1,
      clientName: 'Sophie Martin', clientEmail: 'sophie@email.com',
      date: '14 Fév 2025',
      items: [
        { productId: 1, productName: 'Robe Soirée Noir', price: 620, qty: 1, size: '38' },
        { productId: 3, productName: 'Blouse Satin Ivoire', price: 195, qty: 1, size: 'M' }
      ],
      total: 620, status: 'delivered'
    },
    {
      id: '#ME-2025-0189', userId: 1,
      clientName: 'Sophie Martin', clientEmail: 'sophie@email.com',
      date: '28 Jan 2025',
      items: [{ productId: 2, productName: 'Manteau Cachemire Beige', price: 890, qty: 1, size: 'S' }],
      total: 890, status: 'shipped'
    },
    {
      id: '#ME-2025-0156', userId: 1,
      clientName: 'Sophie Martin', clientEmail: 'sophie@email.com',
      date: '10 Jan 2025',
      items: [
        { productId: 3, productName: 'Blouse Satin Ivoire', price: 195, qty: 1, size: 'XS' },
        { productId: 4, productName: 'Pantalon Wide Leg', price: 310, qty: 1, size: '38' }
      ],
      total: 310, status: 'processing'
    },
    // Admin orders
    {
      id: '#ME-2025-0842', userId: 3,
      clientName: 'Léa Bernard', clientEmail: 'lea.bernard@email.com',
      date: '19 Fév 2025',
      items: [{ productId: 5, productName: 'Robe Midi Floral', price: 280, qty: 1, size: '36' }],
      total: 340, status: 'processing'
    },
    {
      id: '#ME-2025-0841', userId: 4,
      clientName: 'Marc Rousseau', clientEmail: 'marc.rousseau@email.com',
      date: '19 Fév 2025',
      items: [{ productId: 7, productName: 'Costume Marine Slim', price: 980, qty: 1, size: '50' }],
      total: 890, status: 'delivered'
    },
    {
      id: '#ME-2025-0840', userId: 5,
      clientName: 'Camille Durand', clientEmail: 'camille.d@email.com',
      date: '18 Fév 2025',
      items: [{ productId: 10, productName: 'Pull Cachemire Navy', price: 350, qty: 1, size: 'M' }],
      total: 175, status: 'shipped'
    },
    {
      id: '#ME-2025-0839', userId: 6,
      clientName: 'Thomas Petit', clientEmail: 'thomas.petit@email.com',
      date: '18 Fév 2025',
      items: [{ productId: 2, productName: 'Manteau Cachemire Beige', price: 890, qty: 1, size: 'L' }],
      total: 620, status: 'delivered'
    },
  ];

  getClientOrders(userId: number): Order[] {
    return this.mockOrders.filter(o => o.userId === userId);
  }

  getAllOrders(): Order[] {
    return this.mockOrders;
  }

  getRecentOrders(limit = 5): Order[] {
    return this.mockOrders.slice(0, limit);
  }

  updateStatus(orderId: string, status: Order['status']): void {
    const order = this.mockOrders.find(o => o.id === orderId);
    if (order) order.status = status;
  }
}
