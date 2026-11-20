import { afterNextRender, ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { LoginFormComponent } from '../../components/login-form/login-form.component';
import { SessionService } from '../../core/auth/session.service';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [LoginFormComponent],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginPageComponent {
  private readonly session = inject(SessionService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly title = inject(Title);

  protected readonly returnUrl = this.readReturnUrl();

  constructor() {
    this.title.setTitle('Login | FitMaker');
    afterNextRender(() => {
      this.session.restore();
      if (this.session.isLoggedIn()) {
        void this.router.navigateByUrl(this.returnUrl);
      }
    });
  }

  private readReturnUrl(): string {
    const value = this.route.snapshot.queryParamMap.get('returnUrl');
    if (value && value.startsWith('/') && !value.startsWith('//')) {
      return value;
    }
    return '/dashboard';
  }
}
