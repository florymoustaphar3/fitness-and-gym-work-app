import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  let fixture: ComponentFixture<HeaderComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderComponent);
    element = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
  });

  function click(selector: string): Promise<void> {
    element.querySelector<HTMLElement>(selector)?.click();
    return fixture.whenStable();
  }

  it('shows the brand and every navigation item', () => {
    expect(element.querySelector('.brand-main')?.textContent).toContain('FitMaker');
    expect(element.querySelector('.brand-tagline')?.textContent).toContain('Transform Your Body');

    const labels = Array.from(element.querySelectorAll('.nav-main > .nav-item > .nav-link, .nav-main > .nav-item > .nav-split > .nav-link')).map(
      (link) => link.textContent?.trim(),
    );
    expect(labels).toEqual(['Programs', 'Coaching', 'Membership', 'About Us']);
  });

  it('links Login and Sign Up to their pages', () => {
    expect(element.querySelector('.btn-outline')?.getAttribute('href')).toBe('/login');
    expect(element.querySelector('.btn-primary')?.getAttribute('href')).toBe('/signup');
  });

  it('opens and closes the mobile menu', async () => {
    const menu = element.querySelector('.menu-main');
    const toggle = element.querySelector('.menu-btn');

    await click('.menu-btn');
    expect(menu?.classList).toContain('menu-main-open');
    expect(toggle?.getAttribute('aria-expanded')).toBe('true');

    await click('.menu-btn');
    expect(menu?.classList).not.toContain('menu-main-open');
  });

  it('opens one dropdown at a time', async () => {
    const [programs, coaching] = Array.from(element.querySelectorAll<HTMLElement>('.submenu-main'));

    await click('button.nav-caret[aria-controls="submenu-0"]');
    expect(programs.classList).toContain('submenu-main-open');

    await click('button.nav-caret[aria-controls="submenu-1"]');
    expect(programs.classList).not.toContain('submenu-main-open');
    expect(coaching.classList).toContain('submenu-main-open');
  });

  it('closes everything on a click outside the header', async () => {
    await click('.menu-btn');
    document.body.click();
    await fixture.whenStable();
    expect(element.querySelector('.menu-main')?.classList).not.toContain('menu-main-open');
  });

  it('shows a searchable field like the workouts header', () => {
    const input = element.querySelector<HTMLInputElement>('#home-search');
    expect(input).toBeTruthy();
    expect(input?.placeholder).toContain('Search');
  });
});
