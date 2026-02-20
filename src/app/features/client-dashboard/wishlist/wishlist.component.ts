import { Component, inject } from '@angular/core';
import { ProductService } from '../../../core/services/product.service';
import { ProductCardComponent } from '../../../shared/components/product-card/product-card.component';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [ProductCardComponent],
  template: `
    <div class="animate-fade-in-up">
      <div class="dash-header">
        <h1 class="dash-greeting">Mes Favoris</h1>
        <p class="dash-sub">{{ items.length }} articles dans votre liste de souhaits</p>
      </div>
      <div class="wishlist-grid stagger">
        @for (product of items; track product.id; let i = $index) {
          <app-product-card [product]="product" [animationDelay]="i * 60" />
        }
      </div>
    </div>
  `,
  styles: [`
    .dash-header { margin-bottom: 28px; }
    .dash-greeting { font-family: var(--font-display); font-size: 2rem; font-weight: 300; }
    .dash-sub { font-size: 0.82rem; color: var(--slate); }
    .wishlist-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  `]
})
export class WishlistComponent {
  private productService = inject(ProductService);
  items = this.productService.getAllProducts().slice(0, 4);
}
