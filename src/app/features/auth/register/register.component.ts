import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  private auth = inject(AuthService);
  private toast = inject(ToastService);
  private router = inject(Router);

  firstName = '';
  lastName = '';
  email = '';
  password = '';
  isLoading = false;

  onSubmit(): void {
    if (!this.firstName || !this.email || !this.password) return;
    this.isLoading = true;
    setTimeout(() => {
      const result = this.auth.register(this.firstName, this.lastName, this.email, this.password);
      this.isLoading = false;
      this.toast.success(result.message);
      this.router.navigate(['/dashboard']);
    }, 600);
  }
}
