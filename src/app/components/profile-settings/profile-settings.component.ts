import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, PLATFORM_ID, afterNextRender, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { SessionService } from '../../core/auth/session.service';

type TrainingGoal = 'Build muscle' | 'Lose fat' | 'Get stronger' | 'Stay consistent';
type WeightUnit = 'kg' | 'lb';

interface TrainingPreferences {
  goal: TrainingGoal;
  units: WeightUnit;
  reminders: boolean;
}

const PREFERENCES_KEY = 'fitmaker.preferences';
const GOALS: TrainingGoal[] = ['Build muscle', 'Lose fat', 'Get stronger', 'Stay consistent'];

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
  protected readonly name = signal('');
  protected readonly email = signal('');
  protected readonly currentPassword = signal('');
  protected readonly nextPassword = signal('');
  protected readonly goal = signal<TrainingGoal>('Build muscle');
  protected readonly units = signal<WeightUnit>('kg');
  protected readonly reminders = signal(true);
  protected readonly message = signal<string | null>(null);
  protected readonly saved = signal(false);

  constructor() {
    afterNextRender(() => {
      const user = this.session.currentUser();
      if (user) {
        this.name.set(user.name);
        this.email.set(user.email);
      }
      this.restorePreferences();
    });
  }

  protected setName(event: Event): void {
    this.name.set(this.readValue(event));
    this.saved.set(false);
  }

  protected setEmail(event: Event): void {
    this.email.set(this.readValue(event));
    this.saved.set(false);
  }

  protected setCurrentPassword(event: Event): void {
    this.currentPassword.set(this.readValue(event));
    this.saved.set(false);
  }

  protected setNextPassword(event: Event): void {
    this.nextPassword.set(this.readValue(event));
    this.saved.set(false);
  }

  protected selectGoal(goal: TrainingGoal): void {
    this.goal.set(goal);
    this.saved.set(false);
  }

  protected selectUnits(units: WeightUnit): void {
    this.units.set(units);
    this.saved.set(false);
  }

  protected toggleReminders(): void {
    this.reminders.update((on) => !on);
    this.saved.set(false);
  }

  protected openExerciseVideos(): void {
    void this.router.navigateByUrl('/admin/exercise-videos');
  }

  protected save(): void {
    const error = this.session.updateProfile(
      this.name(),
      this.email(),
      this.currentPassword(),
      this.nextPassword(),
    );
    this.message.set(error);
    this.saved.set(error === null);
    if (error === null) {
      this.currentPassword.set('');
      this.nextPassword.set('');
      this.persistPreferences();
    }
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
    };
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify(preferences));
  }
}
