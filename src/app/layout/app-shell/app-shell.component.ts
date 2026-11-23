import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { SessionService } from '../../core/auth/session.service';

interface ShellLink {
  label: string;
  icon: 'overview' | 'workouts' | 'schedule' | 'classes' | 'progress' | 'nutrition' | 'messages' | 'leaderboard';
  path: string;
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

  readonly title = input('Overview');

  protected readonly menuOpen = signal(false);
  protected readonly searchQuery = signal('');
  protected readonly currentUser = this.session.currentUser;

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
      startWith(this.router.url),
    ),
    { initialValue: this.router.url },
  );

  protected readonly workspaceNav: ShellLink[] = [
    { label: 'Overview', icon: 'overview', path: '/dashboard' },
    { label: 'My Workouts', icon: 'workouts', path: '/workouts' },
    { label: 'Schedule', icon: 'schedule', path: '/schedule' },
    { label: 'Classes', icon: 'classes', path: '/classes' },
    { label: 'My Progress', icon: 'progress', path: '/progress' },
    { label: 'Nutrition', icon: 'nutrition', path: '/nutrition' },
    { label: 'Messages', icon: 'messages', path: '/messages' },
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

  protected onSearchInput(event: Event): void {
    const value = event.target instanceof HTMLInputElement ? event.target.value : '';
    this.searchQuery.set(value);
  }

  protected submitSearch(event: Event): void {
    event.preventDefault();
    const query = this.searchQuery().trim();
    this.closeMenu();
    void this.router.navigate(['/workouts'], query ? { queryParams: { q: query } } : {});
  }

  protected logOut(): void {
    this.session.logOut();
    this.closeMenu();
    void this.router.navigateByUrl('/');
  }
}
