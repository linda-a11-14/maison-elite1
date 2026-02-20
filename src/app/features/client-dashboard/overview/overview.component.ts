import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { OrderService } from '../../../core/services/order.service';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss'
})
export class OverviewComponent {
  protected auth = inject(AuthService);
  protected orderService = inject(OrderService);

  get user() { return this.auth.currentUser(); }
  get recentOrders() { return this.orderService.getClientOrders(this.user?.id ?? 0).slice(0, 3); }

  statusLabel(status: string): string {
    const map: Record<string, string> = { processing:'En cours', shipped:'Expédié', delivered:'Livré', cancelled:'Annulé' };
    return map[status] ?? status;
  }
}
