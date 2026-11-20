import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { SessionService } from '../../core/auth/session.service';

interface ShellLink {
  label: string;
  icon: 'overview' | 'workouts' | 'schedule' | 'progress' | 'nutrition' | 'messages';
  active?: boolean;
}

@Component({
  selector: 'app-shell',
  imports: [RouterLink],
  templateUrl: './app-shell.component.html',
  styleUrl: './app-shell.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'closeMenu()',
  },
})
export class AppShellComponent {
  private readonly session = inject(SessionService);
  private readonly router = inject(Router);

  protected readonly menuOpen = signal(false);
  protected readonly currentUser = this.session.currentUser;

  protected readonly primaryNav: ShellLink[] = [
    { label: 'Overview', icon: 'overview', active: true },
    { label: 'My Workouts', icon: 'workouts' },
    { label: 'Schedule', icon: 'schedule' },
    { label: 'My Progress', icon: 'progress' },
  ];

  protected readonly secondaryNav: ShellLink[] = [
    { label: 'Nutrition', icon: 'nutrition' },
    { label: 'Messages', icon: 'messages' },
  ];

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected logOut(): void {
    this.session.logOut();
    this.closeMenu();
    void this.router.navigateByUrl('/');
  }
}
