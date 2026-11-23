import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { SessionService } from '../../core/auth/session.service';

interface ShellLink {
  label: string;
  icon: 'overview' | 'workouts' | 'schedule' | 'classes' | 'progress' | 'nutrition' | 'messages' | 'leaderboard';
  path?: string;
}

@Component({
  selector: 'app-shell',
  imports: [NgTemplateOutlet, RouterLink],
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

  readonly title = input('My Dashboard');

  protected readonly menuOpen = signal(false);
  protected readonly currentUser = this.session.currentUser;

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
      startWith(this.router.url),
    ),
    { initialValue: this.router.url },
  );

  protected readonly primaryNav: ShellLink[] = [
    { label: 'Overview', icon: 'overview', path: '/dashboard' },
    { label: 'My Workouts', icon: 'workouts', path: '/workouts' },
    { label: 'Schedule', icon: 'schedule', path: '/schedule' },
    { label: 'Classes', icon: 'classes', path: '/classes' },
    { label: 'My Progress', icon: 'progress', path: '/progress' },
  ];

  protected readonly secondaryNav: ShellLink[] = [
    { label: 'Nutrition', icon: 'nutrition', path: '/nutrition' },
    { label: 'Messages', icon: 'messages' },
    { label: 'Leaderboard', icon: 'leaderboard', path: '/leaderboard' },
  ];

  protected isCurrent(path: string): boolean {
    const current = this.url().split(/[?#]/)[0];
    return current === path || current.startsWith(`${path}/`);
  }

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
