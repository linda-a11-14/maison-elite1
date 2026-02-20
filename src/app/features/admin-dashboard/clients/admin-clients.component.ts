import { Component, inject } from '@angular/core';
import { ToastService } from '../../../core/services/toast.service';

const mockClients = [
  { name:'Sophie Martin', email:'sophie@email.com', since:'Avr 2023', orders:12, total:2840 },
  { name:'Léa Bernard', email:'lea.bernard@email.com', since:'Jan 2024', orders:5, total:1200 },
  { name:'Marc Rousseau', email:'marc.rousseau@email.com', since:'Sep 2022', orders:18, total:5670 },
  { name:'Camille Durand', email:'camille.d@email.com', since:'Fév 2025', orders:2, total:340 },
  { name:'Thomas Petit', email:'thomas.petit@email.com', since:'Nov 2023', orders:7, total:2100 },
];

@Component({
  selector: 'app-admin-clients',
  standalone: true,
  imports: [],
  template: `
    <div class="animate-fade-in-up">
      <div class="page-header">
        <h1>Clients</h1>
        <p>3 241 clients enregistrés</p>
      </div>
      <div class="admin-card">
        <table class="data-table">
          <thead>
            <tr><th>Client</th><th>E-mail</th><th>Inscription</th><th>Commandes</th><th>Total dépensé</th><th>Actions</th></tr>
          </thead>
          <tbody>
            @for (c of clients; track c.email) {
              <tr>
                <td>{{ c.name }}</td>
                <td>{{ c.email }}</td>
                <td>{{ c.since }}</td>
                <td>{{ c.orders }}</td>
                <td>{{ c.total.toLocaleString('fr-FR') }} €</td>
                <td><button class="action-btn view" (click)="toast.info('Profil de ' + c.name)">Voir profil</button></td>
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
export class AdminClientsComponent {
  protected toast = inject(ToastService);
  clients = mockClients;
}
