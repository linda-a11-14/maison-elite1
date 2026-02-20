import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-client-dashboard',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './client-dashboard.component.html',
  styleUrl: './client-dashboard.component.scss'
})
export class ClientDashboardComponent {
  protected auth = inject(AuthService);

  get user() { return this.auth.currentUser(); }

  get initials(): string {
    const u = this.user;
    return u ? `${u.firstName[0]}${u.lastName[0]}` : '?';
  }

  logout() { this.auth.logout(); }
}
