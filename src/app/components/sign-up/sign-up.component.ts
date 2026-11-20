import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SessionService } from '../../core/auth/session.service';

type AuthMode = 'signup' | 'login';

interface CommunityFeature {
  titleLead: string;
  titleAccent: string;
  titleTail?: string;
  text: string;
}

@Component({
  selector: 'app-signup',
  imports: [FormsModule],
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignUpComponent {
  private readonly session = inject(SessionService);
  private readonly router = inject(Router);

  protected readonly mode = signal<AuthMode>('signup');
  protected readonly name = signal('');
  protected readonly email = signal('');
  protected readonly password = signal('');
  protected readonly error = signal<string | null>(null);

  protected readonly features: CommunityFeature[] = [
    {
      titleLead: '',
      titleAccent: 'Personalized',
      titleTail: 'Workout Plans',
      text: 'Custom programs built around your goals, schedule, and experience level.',
    },
    {
      titleLead: 'Expert',
      titleAccent: 'Coaching',
      text: 'Work with coaches who keep you accountable and refine your form.',
    },
    {
      titleLead: 'Community',
      titleAccent: 'Support',
      text: 'Stay motivated with members who share the same fitness journey.',
    },
    {
      titleLead: 'Exclusive',
      titleAccent: 'Resources',
      text: 'Unlock guides, meal ideas, and tools available only to members.',
    },
  ];

  protected setMode(mode: AuthMode): void {
    this.mode.set(mode);
    this.error.set(null);
  }

  protected submit(): void {
    const message =
      this.mode() === 'signup'
        ? this.session.signUp(this.name(), this.email(), this.password())
        : this.session.logIn(this.email(), this.password());
    this.error.set(message);
    if (!message) {
      void this.router.navigateByUrl('/dashboard');
    }
  }

  protected signUpWithGoogle(): void {
    this.error.set('Google sign-in is not available yet. Use your email.');
  }
}
