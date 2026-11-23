import { ChangeDetectionStrategy, Component, ElementRef, inject, output, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SessionService } from '../../core/auth/session.service';

interface NavLink {
  label: string;
  path: string;
  fragment?: string;
}

interface NavItem extends NavLink {
  children?: NavLink[];
}

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:click)': 'closeIfOutside($event)',
    '(document:keydown.escape)': 'closeAll()',
  },
})
export class HeaderComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly session = inject(SessionService);

  readonly searchRequested = output<void>();
  protected readonly isLoggedIn = this.session.isLoggedIn;

  protected readonly navItems: NavItem[] = [
    { label: 'Home', path: '/' },
    {
      label: 'Programs',
      path: '/',
      fragment: 'services',
      children: [
        { label: 'Strength Training', path: '/', fragment: 'services' },
        { label: 'Weight Loss', path: '/', fragment: 'services' },
        { label: 'Cardio & Endurance', path: '/', fragment: 'services' },
      ],
    },
    {
      label: 'Coaching',
      path: '/',
      fragment: 'trainers',
      children: [
        { label: 'Personal Coaching', path: '/', fragment: 'trainers' },
        { label: 'Online Coaching', path: '/', fragment: 'trainers' },
      ],
    },
    { label: 'Membership', path: '/', fragment: 'plans' },
    { label: 'About Us', path: '/', fragment: 'faq' },
  ];

  protected readonly menuOpen = signal(false);
  protected readonly openDropdown = signal<string | null>(null);

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected toggleDropdown(label: string): void {
    this.openDropdown.update((current) => (current === label ? null : label));
  }

  protected closeAll(): void {
    this.menuOpen.set(false);
    this.openDropdown.set(null);
  }

  protected closeIfOutside(event: Event): void {
    if (!this.host.nativeElement.contains(event.target as Node)) {
      this.closeAll();
    }
  }
}
