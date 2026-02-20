import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="animate-fade-in-up">
      <div class="dash-header">
        <h1 class="dash-greeting">Mon Profil</h1>
        <p class="dash-sub">Gérez vos informations personnelles</p>
      </div>
      <div class="profile-form">
        <div class="name-row">
          <div class="form-group">
            <label class="form-label">Prénom</label>
            <input class="form-input" type="text" [(ngModel)]="firstName">
          </div>
          <div class="form-group">
            <label class="form-label">Nom</label>
            <input class="form-input" type="text" [(ngModel)]="lastName">
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">E-mail</label>
          <input class="form-input" type="email" [(ngModel)]="email">
        </div>
        <div class="form-group">
          <label class="form-label">Téléphone</label>
          <input class="form-input" type="tel" [(ngModel)]="phone">
        </div>
        <button class="btn-primary" style="max-width:200px" (click)="save()">Sauvegarder</button>
      </div>
    </div>
  `,
  styles: [`
    .dash-header { margin-bottom: 28px; }
    .dash-greeting { font-family: var(--font-display); font-size: 2rem; font-weight: 300; }
    .dash-sub { font-size: 0.82rem; color: var(--slate); }
    .profile-form { background: white; padding: 36px; max-width: 560px; }
    .name-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  `]
})
export class ProfileComponent {
  private auth = inject(AuthService);
  protected toast = inject(ToastService);

  get user() { return this.auth.currentUser(); }
  firstName = this.user?.firstName ?? '';
  lastName = this.user?.lastName ?? '';
  email = this.user?.email ?? '';
  phone = this.user?.phone ?? '';

  save() { this.toast.success('Profil mis à jour avec succès'); }
}
