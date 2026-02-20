import { Component, inject } from '@angular/core';
import { OrderService } from '../../../core/services/order.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [],
  template: `
    <div class="animate-fade-in-up">
      <div class="page-header">
        <h1>Commandes</h1>
        <p>842 commandes ce mois</p>
      </div>
      <div class="admin-card">
        <table class="data-table">
          <thead>
            <tr><th>N°</th><th>Client</th><th>Date</th><th>Articles</th><th>Total</th><th>Statut</th><th>Actions</th></tr>
          </thead>
          <tbody>
            @for (order of orders; track order.id) {
              <tr>
                <td>{{ order.id }}</td>
                <td>{{ order.clientName }}</td>
                <td>{{ order.date }}</td>
                <td>{{ order.items.length }}</td>
                <td>{{ order.total }} €</td>
                <td><span class="status-badge" [class]="order.status">{{ statusLabel(order.status) }}</span></td>
                <td style="display:flex;gap:6px">
                  <button class="action-btn edit" (click)="toast.info('Détails ' + order.id)">Modifier</button>
                  <button class="action-btn delete" (click)="toast.error('Commande annulée')">Annuler</button>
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
export class AdminOrdersComponent {
  protected orderService = inject(OrderService);
  protected toast = inject(ToastService);

  get orders() { return this.orderService.getAllOrders(); }

  statusLabel(s: string): string {
    const m: Record<string, string> = { processing:'En cours', shipped:'Expédié', delivered:'Livré', cancelled:'Annulé' };
    return m[s] ?? s;
  }
}
