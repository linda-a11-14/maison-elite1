import { Component, inject } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { OrderService } from '../../../core/services/order.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-client-orders',
  standalone: true,
  imports: [],
  template: `
    <div class="animate-fade-in-up">
      <div class="dash-header">
        <h1 class="dash-greeting">Mes Commandes</h1>
        <p class="dash-sub">Historique complet de vos achats</p>
      </div>
      <table class="data-table">
        <thead>
          <tr>
            <th>N° Commande</th><th>Date</th><th>Articles</th>
            <th>Total</th><th>Statut</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          @for (order of orders; track order.id) {
            <tr>
              <td>{{ order.id }}</td>
              <td>{{ order.date }}</td>
              <td>{{ order.items.length }} article(s)</td>
              <td>{{ order.total }} €</td>
              <td><span class="status-badge" [class]="order.status">{{ statusLabel(order.status) }}</span></td>
              <td>
                <button class="action-btn view" (click)="toast.info('Détails de ' + order.id)">
                  {{ order.status === 'shipped' ? 'Suivre' : 'Détails' }}
                </button>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .dash-header { margin-bottom: 28px; }
    .dash-greeting { font-family: var(--font-display); font-size: 2rem; font-weight: 300; }
    .dash-sub { font-size: 0.82rem; color: var(--slate); }
  `]
})
export class ClientOrdersComponent {
  protected auth = inject(AuthService);
  protected orderService = inject(OrderService);
  protected toast = inject(ToastService);

  get orders() { return this.orderService.getClientOrders(this.auth.currentUser()?.id ?? 0); }

  statusLabel(status: string): string {
    const map: Record<string, string> = { processing:'En cours', shipped:'Expédié', delivered:'Livré', cancelled:'Annulé' };
    return map[status] ?? status;
  }
}
