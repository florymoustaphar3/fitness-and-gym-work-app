import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, PLATFORM_ID, afterNextRender, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { SessionService } from '../../core/auth/session.service';

type SettingsTab = 'general' | 'fitness' | 'privacy' | 'billing';
type TrainingGoal = 'Build muscle' | 'Lose fat' | 'Get stronger' | 'Stay consistent';
type WeightUnit = 'kg' | 'lb';
type Appearance = 'dark' | 'light';
type Language = 'English' | 'Afrikaans' | 'Zulu';

interface TrainingPreferences {
  goal: TrainingGoal;
  units: WeightUnit;
  reminders: boolean;
  mealReminders: boolean;
  communityUpdates: boolean;
  phone: string;
  country: string;
  timeZone: string;
  language: Language;
  appearance: Appearance;
  photo: string | null;
}

const PREFERENCES_KEY = 'fitmaker.preferences';
const GOALS: TrainingGoal[] = ['Build muscle', 'Lose fat', 'Get stronger', 'Stay consistent'];
const COUNTRIES = ['South Africa', 'United States', 'United Kingdom', 'Canada', 'Australia'];
const TIME_ZONES = ['GMT UTC +00:00', 'SAST UTC +02:00', 'EST UTC -05:00', 'PST UTC -08:00'];
const LANGUAGES: Language[] = ['English', 'Afrikaans', 'Zulu'];

const DEFAULTS: TrainingPreferences = {
  goal: 'Build muscle',
  units: 'kg',
  reminders: true,
  mealReminders: false,
  communityUpdates: true,
  phone: '',
  country: 'South Africa',
  timeZone: 'SAST UTC +02:00',
  language: 'English',
  appearance: 'dark',
  photo: null,
};

function splitName(fullName: string): { first: string; last: string } {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return { first: '', last: '' };
  }
  if (parts.length === 1) {
    return { first: parts[0], last: '' };
  }
  return { first: parts[0], last: parts.slice(1).join(' ') };
}

@Component({
  selector: 'app-profile-settings',
  templateUrl: './profile-settings.component.html',
  styleUrl: './profile-settings.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfileSettingsComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly session = inject(SessionService);
  private readonly router = inject(Router);

  protected readonly isAdmin = this.session.isAdmin;
  protected readonly goals = GOALS;
  protected readonly countries = COUNTRIES;
  protected readonly timeZones = TIME_ZONES;
  protected readonly languages = LANGUAGES;

  protected readonly tab = signal<SettingsTab>('general');
  protected readonly firstName = signal('');
  protected readonly lastName = signal('');
  protected readonly email = signal('');
  protected readonly phone = signal('');
  protected readonly country = signal(DEFAULTS.country);
  protected readonly timeZone = signal(DEFAULTS.timeZone);
  protected readonly currentPassword = signal('');
  protected readonly nextPassword = signal('');
  protected readonly goal = signal<TrainingGoal>(DEFAULTS.goal);
  protected readonly units = signal<WeightUnit>(DEFAULTS.units);
  protected readonly language = signal<Language>(DEFAULTS.language);
  protected readonly appearance = signal<Appearance>(DEFAULTS.appearance);
  protected readonly reminders = signal(DEFAULTS.reminders);
  protected readonly mealReminders = signal(DEFAULTS.mealReminders);
  protected readonly communityUpdates = signal(DEFAULTS.communityUpdates);
  protected readonly photo = signal<string | null>(null);
  protected readonly message = signal<string | null>(null);
  protected readonly saved = signal(false);
  protected readonly twoFactorOn = signal(false);

  protected readonly avatar = computed(() => this.photo() || '/images/hero-athlete.jpg');
  protected readonly displayName = computed(() => `${this.firstName()} ${this.lastName()}`.trim() || 'Member');

  constructor() {
    afterNextRender(() => {
      const user = this.session.currentUser();
      if (user) {
        const parts = splitName(user.name);
        this.firstName.set(parts.first);
        this.lastName.set(parts.last);
        this.email.set(user.email);
      }
      this.restorePreferences();
    });
  }

  protected selectTab(tab: SettingsTab): void {
    this.tab.set(tab);
    this.message.set(null);
    this.saved.set(false);
  }

  protected setField(field: 'firstName' | 'lastName' | 'email' | 'phone' | 'currentPassword' | 'nextPassword', event: Event): void {
    const value = this.readValue(event);
    switch (field) {
      case 'firstName':
        this.firstName.set(value);
        break;
      case 'lastName':
        this.lastName.set(value);
        break;
      case 'email':
        this.email.set(value);
        break;
      case 'phone':
        this.phone.set(value);
        break;
      case 'currentPassword':
        this.currentPassword.set(value);
        break;
      case 'nextPassword':
        this.nextPassword.set(value);
        break;
    }
    this.saved.set(false);
  }

  protected setSelect(field: 'country' | 'timeZone' | 'language' | 'units' | 'appearance', event: Event): void {
    const value = event.target instanceof HTMLSelectElement ? event.target.value : '';
    switch (field) {
      case 'country':
        this.country.set(value);
        break;
      case 'timeZone':
        this.timeZone.set(value);
        break;
      case 'language':
        this.language.set(value as Language);
        break;
      case 'units':
        this.units.set(value === 'lb' ? 'lb' : 'kg');
        break;
      case 'appearance':
        this.appearance.set(value === 'light' ? 'light' : 'dark');
        break;
    }
    this.saved.set(false);
  }

  protected selectGoal(goal: TrainingGoal): void {
    this.goal.set(goal);
    this.saved.set(false);
  }

  protected toggle(flag: 'reminders' | 'mealReminders' | 'communityUpdates' | 'twoFactorOn'): void {
    switch (flag) {
      case 'reminders':
        this.reminders.update((on) => !on);
        break;
      case 'mealReminders':
        this.mealReminders.update((on) => !on);
        break;
      case 'communityUpdates':
        this.communityUpdates.update((on) => !on);
        break;
      case 'twoFactorOn':
        this.twoFactorOn.update((on) => !on);
        break;
    }
    this.saved.set(false);
  }

  protected onPhoto(event: Event): void {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || !input.files?.length) {
      return;
    }
    const file = input.files[0];
    if (!file.type.startsWith('image/')) {
      this.message.set('Choose an image file for your photo.');
      return;
    }
    if (file.size > 700_000) {
      this.message.set('Keep the photo under 700 KB for this device.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        this.photo.set(reader.result);
        this.saved.set(false);
      }
    };
    reader.readAsDataURL(file);
  }

  protected cancel(): void {
    const user = this.session.currentUser();
    if (user) {
      const parts = splitName(user.name);
      this.firstName.set(parts.first);
      this.lastName.set(parts.last);
      this.email.set(user.email);
    }
    this.currentPassword.set('');
    this.nextPassword.set('');
    this.restorePreferences();
    this.message.set(null);
    this.saved.set(false);
  }

  protected openExerciseVideos(): void {
    void this.router.navigateByUrl('/admin/exercise-videos');
  }

  protected saveGeneral(): void {
    const fullName = `${this.firstName().trim()} ${this.lastName().trim()}`.trim();
    const error = this.session.updateProfile(fullName, this.email(), this.currentPassword(), '');
    this.message.set(error);
    this.saved.set(error === null);
    if (error === null) {
      this.persistPreferences();
    }
  }

  protected saveFitness(): void {
    this.persistPreferences();
    this.message.set(null);
    this.saved.set(true);
  }

  protected savePrivacy(): void {
    const nextPassword = this.nextPassword();
    if (nextPassword) {
      const error = this.session.updateProfile(
        `${this.firstName().trim()} ${this.lastName().trim()}`.trim(),
        this.email(),
        this.currentPassword(),
        nextPassword,
      );
      this.message.set(error);
      this.saved.set(error === null);
      if (error === null) {
        this.currentPassword.set('');
        this.nextPassword.set('');
        this.persistPreferences();
      }
      return;
    }
    this.persistPreferences();
    this.message.set(null);
    this.saved.set(true);
  }

  private readValue(event: Event): string {
    return event.target instanceof HTMLInputElement ? event.target.value : '';
  }

  private restorePreferences(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const raw = localStorage.getItem(PREFERENCES_KEY);
    if (!raw) {
      return;
    }
    try {
      const parsed = JSON.parse(raw) as Partial<TrainingPreferences>;
      if (parsed.goal && GOALS.includes(parsed.goal)) {
        this.goal.set(parsed.goal);
      }
      if (parsed.units === 'kg' || parsed.units === 'lb') {
        this.units.set(parsed.units);
      }
      if (typeof parsed.reminders === 'boolean') {
        this.reminders.set(parsed.reminders);
      }
      if (typeof parsed.mealReminders === 'boolean') {
        this.mealReminders.set(parsed.mealReminders);
      }
      if (typeof parsed.communityUpdates === 'boolean') {
        this.communityUpdates.set(parsed.communityUpdates);
      }
      if (typeof parsed.phone === 'string') {
        this.phone.set(parsed.phone);
      }
      if (typeof parsed.country === 'string') {
        this.country.set(parsed.country);
      }
      if (typeof parsed.timeZone === 'string') {
        this.timeZone.set(parsed.timeZone);
      }
      if (parsed.language && LANGUAGES.includes(parsed.language)) {
        this.language.set(parsed.language);
      }
      if (parsed.appearance === 'dark' || parsed.appearance === 'light') {
        this.appearance.set(parsed.appearance);
      }
      if (typeof parsed.photo === 'string' || parsed.photo === null) {
        this.photo.set(parsed.photo ?? null);
      }
    } catch {
      localStorage.removeItem(PREFERENCES_KEY);
    }
  }

  private persistPreferences(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const preferences: TrainingPreferences = {
      goal: this.goal(),
      units: this.units(),
      reminders: this.reminders(),
      mealReminders: this.mealReminders(),
      communityUpdates: this.communityUpdates(),
      phone: this.phone(),
      country: this.country(),
      timeZone: this.timeZone(),
      language: this.language(),
      appearance: this.appearance(),
      photo: this.photo(),
    };
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
  }
}
