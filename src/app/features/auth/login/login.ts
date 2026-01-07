import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  /**
   * Credenciales del formulario
   */
  username = '';
  password = '';

  /**
   * Estado del formulario
   */
  readonly isLoading = this.authService.isLoading;
  readonly error = signal<string | null>(null);

  /**
   * Validaciones
   */
  get isUsernameValid(): boolean {
    return this.username.trim().length >= 3;
  }

  get isPasswordValid(): boolean {
    return this.password.length >= 6;
  }

  get isFormValid(): boolean {
    return this.isUsernameValid && this.isPasswordValid;
  }

  /**
   * Maneja el envío del formulario
   */
  async onSubmit(): Promise<void> {
    if (!this.isFormValid) return;

    this.error.set(null);

    const result = await this.authService.login({
      username: this.username,
      password: this.password,
    });

    if (result.success) {
      this.router.navigate(['/dashboard']);
    } else {
      this.error.set(result.error ?? 'Error al iniciar sesión');
    }
  }
}
