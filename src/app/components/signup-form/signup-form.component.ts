import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { SessionService } from '../../core/auth/session.service';

@Component({
  selector: 'app-signup-form',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './signup-form.component.html',
  styleUrl: './signup-form.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignupFormComponent {
  private readonly session = inject(SessionService);
  private readonly router = inject(Router);

  protected readonly name = signal('');
  protected readonly email = signal('');
  protected readonly password = signal('');
  protected readonly error = signal<string | null>(null);
  protected readonly loginLink = '/login';

  protected submit(): void {
    const message = this.session.signUp(this.name(), this.email(), this.password());
    this.error.set(message);
    if (!message) {
      void this.router.navigateByUrl('/onboarding');
    }
  }

  protected continueWithGoogle(): void {
    this.error.set('Google sign-in is not available yet. Use your email.');
  }
}
