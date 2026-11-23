import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map, startWith } from 'rxjs';
import { FooterComponent } from './layout/footer/footer.component';
import { HeaderComponent } from './layout/header/header.component';

@Component({
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  selector: 'app-root',
  styleUrl: './app.component.less',
  templateUrl: './app.component.html',
})
export class AppComponent {
  private readonly router = inject(Router);

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
      startWith(this.router.url),
    ),
    { initialValue: this.router.url },
  );

  protected readonly showSiteChrome = computed(() => {
    const path = this.url().split(/[?#]/)[0];
    return (
      path !== '/login' &&
      path !== '/signup' &&
      !path.startsWith('/dashboard') &&
      !path.startsWith('/workouts') &&
      !path.startsWith('/schedule') &&
      !path.startsWith('/classes') &&
      !path.startsWith('/progress') &&
      !path.startsWith('/nutrition') &&
      !path.startsWith('/messages') &&
      !path.startsWith('/leaderboard') &&
      !path.startsWith('/profile') &&
      !path.startsWith('/admin') &&
      !path.startsWith('/onboarding')
    );
  });
}
