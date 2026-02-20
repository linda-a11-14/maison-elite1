import { Component, inject, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { OrderService } from '../../../core/services/order.service';
import { ProductService } from '../../../core/services/product.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-admin-overview',
  standalone: true,
  imports: [],
  templateUrl: './admin-overview.component.html',
  styleUrl: './admin-overview.component.scss'
})
export class AdminOverviewComponent {
  protected orderService = inject(OrderService);
  protected productService = inject(ProductService);
  protected toast = inject(ToastService);

  readonly months = ['Mar','Avr','Mai','Jun','Jul','Aoû','Sep','Oct','Nov','Déc','Jan','Fév'];
  readonly chartValues = [65,72,58,80,95,88,76,92,110,105,98,118];
  readonly maxVal = Math.max(...[65,72,58,80,95,88,76,92,110,105,98,118]);

  get recentOrders() { return this.orderService.getRecentOrders(4); }
  get topProducts() { return this.productService.getTopProducts(); }

  barHeight(v: number): string { return ((v / this.maxVal) * 100) + '%'; }

  statusLabel(status: string): string {
    const map: Record<string, string> = { processing:'En cours', shipped:'Expédié', delivered:'Livré', cancelled:'Annulé' };
    return map[status] ?? status;
  }
}
