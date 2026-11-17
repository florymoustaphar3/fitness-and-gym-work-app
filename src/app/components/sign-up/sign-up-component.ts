import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

type AuthMode = 'signup' | 'login';

interface CommunityFeature {
  titleLead: string;
  titleAccent: string;
  titleTail?: string;
  text: string;
}

@Component({
  selector: 'app-signup',
  imports: [FormsModule, RouterLink],
  templateUrl: './sign-up-component.html',
  styleUrl: './sign-up-component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignUpComponent {
  protected readonly mode = signal<AuthMode>('signup');
  protected readonly name = signal('');
  protected readonly email = signal('');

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
  }

  protected submit(): void {
    // UI-only for now; wire auth later.
  }

  protected signUpWithGoogle(): void {
    // UI-only for now; wire OAuth later.
  }
}
