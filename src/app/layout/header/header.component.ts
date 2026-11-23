import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  PLATFORM_ID,
  computed,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { SessionService } from '../../core/auth/session.service';

interface NavLink {
  label: string;
  path: string;
  fragment?: string;
}

interface NavItem extends NavLink {
  children?: NavLink[];
}

interface SearchHit {
  id: string;
  label: string;
  detail: string;
  path: string;
  fragment?: string;
}

@Component({
  selector: 'app-header',
  imports: [RouterLink],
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
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);

  protected readonly isLoggedIn = this.session.isLoggedIn;

  protected readonly navItems: NavItem[] = [
    {
      label: 'Programs',
      path: '/',
      fragment: 'services',
      children: [
        { label: 'Strength Training', path: '/', fragment: 'building-muscle' },
        { label: 'Weight Loss', path: '/', fragment: 'losing-weight' },
        { label: 'Cardio & Endurance', path: '/', fragment: 'training-in-home' },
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

  private readonly searchIndex: SearchHit[] = [
    {
      id: 'programs',
      label: 'Programs',
      detail: 'Browse all services and programs',
      path: '/',
      fragment: 'services',
    },
    {
      id: 'strength',
      label: 'Strength Training',
      detail: 'Building muscle program details',
      path: '/',
      fragment: 'building-muscle',
    },
    {
      id: 'weight-loss',
      label: 'Weight Loss',
      detail: 'Losing weight program details',
      path: '/',
      fragment: 'losing-weight',
    },
    {
      id: 'cardio',
      label: 'Cardio & Endurance',
      detail: 'Home training and cardio program details',
      path: '/',
      fragment: 'training-in-home',
    },
    {
      id: 'gym',
      label: 'Gym Plan',
      detail: 'Structured gym program details',
      path: '/',
      fragment: 'gym-plan',
    },
    {
      id: 'coaching',
      label: 'Coaching',
      detail: 'Personal trainers and coaching',
      path: '/',
      fragment: 'trainers',
    },
    {
      id: 'membership',
      label: 'Membership',
      detail: 'Membership plans and pricing',
      path: '/',
      fragment: 'plans',
    },
    {
      id: 'tools',
      label: 'Fitness Tools',
      detail: 'Calculators and helper tools',
      path: '/',
      fragment: 'tools',
    },
    {
      id: 'about',
      label: 'About Us',
      detail: 'FAQ and how FitMaker works',
      path: '/',
      fragment: 'faq',
    },
  ];

  protected readonly menuOpen = signal(false);
  protected readonly openDropdown = signal<string | null>(null);
  protected readonly searchQuery = signal('');
  protected readonly searchOpen = signal(false);
  protected readonly activeResult = signal(0);

  protected readonly searchResults = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    if (!query) {
      return this.searchIndex.slice(0, 6);
    }
    return this.searchIndex
      .filter((item) => `${item.label} ${item.detail}`.toLowerCase().includes(query))
      .slice(0, 8);
  });

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
      startWith(this.router.url),
    ),
    { initialValue: this.router.url },
  );

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected toggleDropdown(label: string, event?: Event): void {
    event?.stopPropagation();
    this.openDropdown.update((current) => (current === label ? null : label));
  }

  protected closeAll(): void {
    this.menuOpen.set(false);
    this.openDropdown.set(null);
    this.searchOpen.set(false);
    this.activeResult.set(0);
  }

  protected closeIfOutside(event: Event): void {
    if (!this.host.nativeElement.contains(event.target as Node)) {
      this.closeAll();
    }
  }

  protected isActive(item: NavItem): boolean {
    const tree = this.router.parseUrl(this.url());
    const fragment = tree.fragment;
    const onHome = this.isHomePath(tree);

    if (!onHome) {
      return false;
    }

    if (item.fragment) {
      if (item.fragment === 'services') {
        return (
          fragment === 'services' ||
          fragment === 'building-muscle' ||
          fragment === 'losing-weight' ||
          fragment === 'training-in-home' ||
          fragment === 'gym-plan'
        );
      }
      return fragment === item.fragment;
    }

    return !fragment;
  }

  protected goTo(path: string, fragment?: string): void {
    void this.router.navigateByUrl(fragment ? `${path}#${fragment}` : path).then(() => {
      if (fragment) {
        this.scrollToFragment(fragment);
      } else if (path === '/' && isPlatformBrowser(this.platformId)) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
    this.searchQuery.set('');
    this.closeAll();
  }

  protected onSearchFocus(): void {
    this.searchOpen.set(true);
    this.openDropdown.set(null);
  }

  protected onSearchInput(event: Event): void {
    const value = event.target instanceof HTMLInputElement ? event.target.value : '';
    this.searchQuery.set(value);
    this.searchOpen.set(true);
    this.activeResult.set(0);
  }

  protected onSearchKeydown(event: KeyboardEvent): void {
    const results = this.searchResults();
    if (event.key === 'ArrowDown' && results.length) {
      event.preventDefault();
      this.activeResult.update((index) => (index + 1) % results.length);
      return;
    }
    if (event.key === 'ArrowUp' && results.length) {
      event.preventDefault();
      this.activeResult.update((index) => (index - 1 + results.length) % results.length);
      return;
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      const selected = results[this.activeResult()] ?? results[0];
      if (selected) {
        this.selectResult(selected);
      }
    }
  }

  protected submitSearch(event: Event): void {
    event.preventDefault();
    const selected = this.searchResults()[this.activeResult()] ?? this.searchResults()[0];
    if (selected) {
      this.selectResult(selected);
    }
  }

  protected selectResult(result: SearchHit): void {
    this.goTo(result.path, result.fragment);
  }

  private isHomePath(tree: ReturnType<Router['parseUrl']>): boolean {
    const primary = tree.root.children['primary'];
    if (!primary || primary.segments.length === 0) {
      return true;
    }
    return primary.segments.length === 1 && primary.segments[0].path === '';
  }

  private scrollToFragment(fragment?: string): void {
    if (!fragment || !isPlatformBrowser(this.platformId)) {
      return;
    }
    requestAnimationFrame(() => {
      document.getElementById(fragment)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
}
