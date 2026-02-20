import { Component, inject } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { ProductService } from '../../../core/services/product.service';

@Component({
  selector: 'app-admin-inventory',
  standalone: true,
  imports: [TitleCasePipe],
  template: `
    <div class="animate-fade-in-up">
      <div class="page-header">
        <h1>Inventaire</h1>
        <p>Gestion des stocks en temps réel</p>
      </div>
      <div class="admin-card">
        <table class="data-table">
          <thead>
            <tr><th>Produit</th><th>Référence</th><th>Catégorie</th><th>Stock</th><th>Statut</th></tr>
          </thead>
          <tbody>
            @for (p of products; track p.id) {
              <tr>
                <td>{{ p.name }}</td>
                <td style="font-size:0.72rem;color:var(--slate)">ME-{{ p.id.toString().padStart(3,'0') }}</td>
                <td>{{ p.gender | titlecase }} · {{ p.category }}</td>
                <td>{{ p.stock }} pcs</td>
                <td>
                  <span class="status-badge" [class]="p.stock === 0 ? 'cancelled' : p.stock < 5 ? 'processing' : 'delivered'">
                    {{ p.stock === 0 ? 'Rupture' : p.stock < 5 ? 'Stock faible' : 'En stock' }}
                  </span>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .page-header h1 { font-family: var(--font-display); font-size: 2rem; font-weight: 300; }
    .page-header p { font-size: 0.8rem; color: var(--slate); margin-bottom: 24px; }
    .admin-card { background: white; padding: 24px; border: 1px solid rgba(0,0,0,0.06); }
  `]
})
export class AdminInventoryComponent {
  private productService = inject(ProductService);
  products = this.productService.getAllProducts();
}
