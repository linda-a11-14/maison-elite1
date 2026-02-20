import { Injectable, signal, computed } from '@angular/core';
import { CartItem, Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  readonly items = signal<CartItem[]>([]);
  readonly isOpen = signal<boolean>(false);

  readonly totalItems = computed(() =>
    this.items().reduce((sum, item) => sum + item.qty, 0)
  );

  readonly totalPrice = computed(() =>
    this.items().reduce((sum, item) => sum + item.price * item.qty, 0)
  );

  addToCart(product: Product, size?: string): void {
    const existing = this.items().find(i => i.id === product.id && i.selectedSize === size);
    if (existing) {
      this.items.update(items =>
        items.map(i => i.id === product.id && i.selectedSize === size
          ? { ...i, qty: i.qty + 1 }
          : i
        )
      );
    } else {
      this.items.update(items => [...items, { ...product, qty: 1, selectedSize: size }]);
    }
  }

  removeFromCart(productId: number, size?: string): void {
    this.items.update(items =>
      items.filter(i => !(i.id === productId && i.selectedSize === size))
    );
  }

  changeQty(productId: number, delta: number, size?: string): void {
    this.items.update(items =>
      items
        .map(i => i.id === productId && i.selectedSize === size
          ? { ...i, qty: i.qty + delta }
          : i
        )
        .filter(i => i.qty > 0)
    );
  }

  clearCart(): void {
    this.items.set([]);
  }

  toggleCart(): void {
    this.isOpen.update(v => !v);
  }

  openCart(): void {
    this.isOpen.set(true);
  }

  closeCart(): void {
    this.isOpen.set(false);
  }
}
