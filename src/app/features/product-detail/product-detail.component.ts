import { Component, OnInit, inject, Input } from '@angular/core';
import { CurrencyPipe, TitleCasePipe, NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../core/models/product.model';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CurrencyPipe, TitleCasePipe, NgFor, RouterLink],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.scss'
})
export class ProductDetailComponent implements OnInit {
  @Input() id!: string;

  protected productService = inject(ProductService);
  protected cart = inject(CartService);
  protected toast = inject(ToastService);

  product?: Product;
  selectedSize?: string;

  ngOnInit(): void {
    this.product = this.productService.getProductById(+this.id);
  }

  selectSize(size: string): void { this.selectedSize = size; }

  addToCart(): void {
    if (!this.product) return;
    this.cart.addToCart(this.product, this.selectedSize);
    this.toast.success(`${this.product.name} ajouté au panier`);
    this.cart.openCart();
  }

  addToWishlist(): void { this.toast.show('Ajouté à vos favoris', '❤'); }
}
