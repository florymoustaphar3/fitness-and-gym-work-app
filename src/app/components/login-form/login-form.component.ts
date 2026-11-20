import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { SessionService } from '../../core/auth/session.service';

@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login-form.component.html',
  styleUrl: './login-form.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginFormComponent {
  readonly returnUrl = input('/dashboard');

  private readonly session = inject(SessionService);
  private readonly router = inject(Router);

  protected readonly email = signal('');
  protected readonly password = signal('');
  protected readonly error = signal<string | null>(null);
  protected readonly accountLink = '/signup';

  protected submit(): void {
    const message = this.session.logIn(this.email(), this.password());
    this.error.set(message);
    if (!message) {
      void this.router.navigateByUrl(this.returnUrl());
    }
  }

  protected continueWithGoogle(): void {
    this.error.set('Google sign-in is not available yet. Use your email.');
  }
}
