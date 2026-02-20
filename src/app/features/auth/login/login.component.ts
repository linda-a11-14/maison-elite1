import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private auth = inject(AuthService);
  private toast = inject(ToastService);
  private router = inject(Router);

  email = '';
  password = '';
  isLoading = false;
  error = '';

  onSubmit(): void {
    if (!this.email || !this.password) {
      this.error = 'Veuillez remplir tous les champs.';
      return;
    }
    this.isLoading = true;
    this.error = '';

    // Simulate async
    setTimeout(() => {
      const result = this.auth.login(this.email, this.password);
      this.isLoading = false;
      if (result.success) {
        this.toast.success(result.message);
        this.router.navigate([this.auth.isAdmin() ? '/admin' : '/dashboard']);
      } else {
        this.error = result.message;
      }
    }, 600);
  }
}
