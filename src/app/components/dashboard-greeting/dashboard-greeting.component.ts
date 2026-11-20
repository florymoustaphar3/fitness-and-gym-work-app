import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { SessionService } from '../../core/auth/session.service';

@Component({
  selector: 'app-dashboard-greeting',
  templateUrl: './dashboard-greeting.component.html',
  styleUrl: './dashboard-greeting.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardGreetingComponent {
  private readonly session = inject(SessionService);

  protected readonly firstName = computed(() => {
    const name = this.session.currentUser()?.name.trim();
    return name ? name.split(' ')[0] : '';
  });
}
