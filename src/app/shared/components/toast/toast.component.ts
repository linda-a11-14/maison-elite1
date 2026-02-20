import { Component, inject } from '@angular/core';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  template: `
    <div class="toast-container">
      @for (toast of toastService.toasts(); track toast.id) {
        <div class="toast" [class]="toast.type">
          <span class="toast-icon">{{ toast.icon }}</span>
          <span class="toast-msg">{{ toast.message }}</span>
          <button class="toast-close" (click)="toastService.remove(toast.id)">✕</button>
        </div>
      }
    </div>
  `,
  styles: [`
    .toast-container {
      position: fixed;
      bottom: 32px; right: 32px;
      z-index: 9999;
      display: flex; flex-direction: column; gap: 10px;
    }
    .toast {
      background: var(--charcoal);
      color: white;
      padding: 14px 18px;
      display: flex; align-items: center; gap: 12px;
      font-size: 0.82rem;
      min-width: 290px;
      border-left: 3px solid var(--gold);
      animation: slideInRight 0.3s ease;
      box-shadow: 0 4px 20px rgba(0,0,0,0.2);

      &.error { border-left-color: var(--danger); }
      &.info { border-left-color: #6BA4B8; }
    }
    .toast-icon { font-size: 0.9rem; }
    .toast-msg { flex: 1; }
    .toast-close {
      background: transparent; border: none;
      color: rgba(255,255,255,0.5);
      cursor: pointer; font-size: 0.7rem;
      &:hover { color: white; }
    }
    @keyframes slideInRight {
      from { transform: translateX(40px); opacity: 0; }
      to   { transform: translateX(0); opacity: 1; }
    }
  `]
})
export class ToastContainerComponent {
  protected toastService = inject(ToastService);
}
