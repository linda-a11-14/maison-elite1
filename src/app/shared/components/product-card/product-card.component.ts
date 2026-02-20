import { Component, Input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { Product } from '../../../core/models/product.model';
import { CartService } from '../../../core/services/cart.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss'
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  @Input() animationDelay = 0;

  protected cart = inject(CartService);
  protected toast = inject(ToastService);

  addToCart(event: Event) {
    event.preventDefault();
    event.stopPropagation();
    this.cart.addToCart(this.product);
    this.toast.success(`${this.product.name} ajouté au panier`);
    this.cart.openCart();
  }

  addToWishlist(event: Event) {
    event.preventDefault();
    event.stopPropagation();
    this.toast.show('Ajouté à vos favoris', '❤');
  }
}
