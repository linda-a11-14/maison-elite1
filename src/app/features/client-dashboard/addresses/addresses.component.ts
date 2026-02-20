import { Component, inject } from '@angular/core';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-addresses',
  standalone: true,
  imports: [],
  template: `
    <div class="animate-fade-in-up">
      <div class="dash-header">
        <h1 class="dash-greeting">Mes Adresses</h1>
        <p class="dash-sub">Gérez vos adresses de livraison</p>
      </div>
      <div class="address-grid">
        <div class="address-card">
          <div class="default-badge">Défaut</div>
          <div class="address-label">Domicile</div>
          <div class="address-text">
            Sophie Martin<br>
            12 Rue de Rivoli<br>
            75001 Paris<br>
            France
          </div>
          <div class="address-actions">
            <button class="action-btn edit" (click)="editAddress()">Modifier</button>
            <button class="action-btn delete" (click)="deleteAddress()">Supprimer</button>
          </div>
        </div>

        <div class="address-card add-card" (click)="addAddress()">
          <div class="add-icon">+</div>
          <div class="add-label">Ajouter une adresse</div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dash-header { margin-bottom: 28px; }
    .dash-greeting { font-family: var(--font-display); font-size: 2rem; font-weight: 300; }
    .dash-sub { font-size: 0.82rem; color: var(--slate); }
    .address-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; max-width: 720px; }
    .address-card { background: white; padding: 28px; border: 1px solid var(--light-gray); position: relative; }
    .default-badge { position: absolute; top: 16px; right: 16px; background: var(--gold); color: white; font-size: 0.58rem; letter-spacing: 2px; text-transform: uppercase; padding: 3px 10px; }
    .address-label { font-family: var(--font-display); font-size: 1.1rem; margin-bottom: 12px; }
    .address-text { font-size: 0.82rem; color: var(--slate); line-height: 1.8; margin-bottom: 16px; }
    .address-actions { display: flex; gap: 8px; }
    .add-card { background: white; border: 2px dashed var(--light-gray); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; cursor: pointer; min-height: 160px; transition: border-color 0.2s; }
    .add-card:hover { border-color: var(--gold); }
    .add-icon { font-size: 1.8rem; color: var(--light-gray); }
    .add-label { font-size: 0.7rem; letter-spacing: 2px; text-transform: uppercase; color: var(--slate); }
  `]
})
export class AddressesComponent {
  protected toast = inject(ToastService);

  editAddress(): void { this.toast.info("Modification de l'adresse"); }
  deleteAddress(): void { this.toast.error('Adresse supprimée'); }
  addAddress(): void { this.toast.info("Ajout d'une adresse"); }
}
