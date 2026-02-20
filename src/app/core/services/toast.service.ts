import { Injectable, signal } from '@angular/core';

export interface Toast {
  id: number;
  message: string;
  icon: string;
  type: 'success' | 'error' | 'info';
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  readonly toasts = signal<Toast[]>([]);
  private counter = 0;

  show(message: string, icon = '✓', type: Toast['type'] = 'success'): void {
    const id = ++this.counter;
    this.toasts.update(t => [...t, { id, message, icon, type }]);
    setTimeout(() => this.remove(id), 3000);
  }

  success(message: string) { this.show(message, '✓', 'success'); }
  error(message: string) { this.show(message, '✕', 'error'); }
  info(message: string) { this.show(message, 'ℹ', 'info'); }

  remove(id: number): void {
    this.toasts.update(t => t.filter(toast => toast.id !== id));
  }
}
