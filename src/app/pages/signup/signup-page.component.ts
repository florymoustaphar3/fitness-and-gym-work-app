import { afterNextRender, ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { SignupFormComponent } from '../../components/signup-form/signup-form.component';
import { SessionService } from '../../core/auth/session.service';

@Component({
  selector: 'app-signup-page',
  imports: [SignupFormComponent],
  templateUrl: './signup-page.component.html',
  styleUrl: './signup-page.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SignupPageComponent {
  private readonly session = inject(SessionService);
  private readonly router = inject(Router);
  private readonly title = inject(Title);

  constructor() {
    this.title.setTitle('Sign Up | FitMaker');
    afterNextRender(() => {
      this.session.restore();
      if (this.session.isLoggedIn()) {
        void this.router.navigateByUrl('/dashboard');
      }
    });
  }
}
