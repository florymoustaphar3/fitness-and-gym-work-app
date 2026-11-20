import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  PLATFORM_ID,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { SessionService } from '../../core/auth/session.service';
import {
  Difficulty,
  Equipment,
  Workout,
  WorkoutGoal,
  WorkoutLibraryService,
} from '../../core/workouts/workout-library.service';

type DaysPerWeek = 2 | 3 | 4 | 5 | 6;
type SessionMinutes = 20 | 30 | 45 | 60;

interface Option<T> {
  value: T;
  label: string;
  hint: string;
}

interface OnboardingAnswers {
  goal: WorkoutGoal;
  level: Difficulty;
  days: DaysPerWeek;
  equipment: Equipment[];
  minutes: SessionMinutes;
}

interface Recommendation {
  workout: Workout;
  link: string;
  meta: string;
  score: number;
}

type StoredPlans = Record<string, OnboardingAnswers>;

const STORAGE_KEY = 'fitmaker.onboarding';
const RESULT_STEP = 5;
const STEP_TITLES = [
  'What is your main goal?',
  'How much training experience do you have?',
  'How many days a week can you train?',
  'What equipment can you use?',
  'How long is a typical session?',
  'Your starting plan',
];
const LEVEL_RANK: Record<Difficulty, number> = { Beginner: 0, Intermediate: 1, Advanced: 2 };

@Component({
  selector: 'app-onboarding-quiz',
  templateUrl: './onboarding-quiz.component.html',
  styleUrl: './onboarding-quiz.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OnboardingQuizComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly router = inject(Router);
  private readonly session = inject(SessionService);
  private readonly library = inject(WorkoutLibraryService);

  protected readonly resultStep = RESULT_STEP;

  protected readonly goals: Option<WorkoutGoal>[] = [
    { value: 'Build muscle', label: 'Build muscle', hint: 'More size and a fuller shape' },
    { value: 'Lose fat', label: 'Lose fat', hint: 'Burn more while keeping strength' },
    { value: 'Get stronger', label: 'Get stronger', hint: 'Heavier lifts and better form' },
    { value: 'Move better', label: 'Move better', hint: 'Mobility, posture and recovery' },
    { value: 'Conditioning', label: 'Conditioning', hint: 'Stamina and heart health' },
  ];

  protected readonly levels: Option<Difficulty>[] = [
    { value: 'Beginner', label: 'Beginner', hint: 'New to training or back after a break' },
    { value: 'Intermediate', label: 'Intermediate', hint: 'Train regularly and know the main lifts' },
    { value: 'Advanced', label: 'Advanced', hint: 'Structured training for two years or more' },
  ];

  protected readonly dayOptions: Option<DaysPerWeek>[] = [
    { value: 2, label: '2 days', hint: 'Light and steady' },
    { value: 3, label: '3 days', hint: 'A balanced week' },
    { value: 4, label: '4 days', hint: 'Strong, steady progress' },
    { value: 5, label: '5 days', hint: 'High commitment' },
    { value: 6, label: '6 days', hint: 'Athlete schedule' },
  ];

  protected readonly equipmentOptions: Option<Equipment>[] = [
    { value: 'Dumbbells', label: 'Dumbbells', hint: 'Free weights at home or the gym' },
    { value: 'Barbell', label: 'Barbell', hint: 'Bar, plates and a rack' },
    { value: 'Resistance bands', label: 'Resistance bands', hint: 'Light and portable' },
    { value: 'No equipment', label: 'No equipment', hint: 'Bodyweight only' },
  ];

  protected readonly minuteOptions: Option<SessionMinutes>[] = [
    { value: 20, label: '20 min', hint: 'Quick and focused' },
    { value: 30, label: '30 min', hint: 'Standard session' },
    { value: 45, label: '45 min', hint: 'Full session' },
    { value: 60, label: '60 min', hint: 'Long session' },
  ];

  protected readonly step = signal(0);
  protected readonly goal = signal<WorkoutGoal | null>(null);
  protected readonly level = signal<Difficulty | null>(null);
  protected readonly days = signal<DaysPerWeek | null>(null);
  protected readonly equipment = signal<Equipment[]>([]);
  protected readonly minutes = signal<SessionMinutes | null>(null);

  protected readonly title = computed(() => STEP_TITLES[this.step()]);
  protected readonly progress = computed(() => Math.min(100, Math.round((this.step() / RESULT_STEP) * 100)));

  protected readonly answers = computed<OnboardingAnswers | null>(() => {
    const goal = this.goal();
    const level = this.level();
    const days = this.days();
    const minutes = this.minutes();
    const equipment = this.equipment();
    if (goal === null || level === null || days === null || minutes === null || equipment.length === 0) {
      return null;
    }
    return { goal, level, days, equipment, minutes };
  });

  protected readonly canContinue = computed(() => {
    switch (this.step()) {
      case 0:
        return this.goal() !== null;
      case 1:
        return this.level() !== null;
      case 2:
        return this.days() !== null;
      case 3:
        return this.equipment().length > 0;
      case 4:
        return this.minutes() !== null;
      default:
        return false;
    }
  });

  protected readonly recommended = computed<Recommendation[]>(() => {
    const plan = this.answers();
    if (!plan) {
      return [];
    }
    const fits = this.library.workouts.filter((workout) =>
      workout.equipment.every((item) => item === 'No equipment' || plan.equipment.includes(item)),
    );
    const levelFit = fits.filter((workout) => LEVEL_RANK[workout.level] <= LEVEL_RANK[plan.level]);
    const pool = levelFit.length >= 3 ? levelFit : fits;
    return pool
      .map((workout) => ({
        workout,
        link: `/workouts/${workout.id}`,
        meta: this.library.equipmentLabel(workout.equipment),
        score: this.score(workout, plan),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  });

  constructor() {
    afterNextRender(() => {
      this.session.restore();
      const email = this.session.currentUser()?.email;
      const saved: OnboardingAnswers | undefined = email ? this.readPlans()[email] : undefined;
      if (saved) {
        this.goal.set(saved.goal);
        this.level.set(saved.level);
        this.days.set(saved.days);
        this.equipment.set(saved.equipment);
        this.minutes.set(saved.minutes);
        this.step.set(RESULT_STEP);
      }
    });
  }

  protected next(): void {
    if (!this.canContinue()) {
      return;
    }
    if (this.step() === RESULT_STEP - 1) {
      const plan = this.answers();
      if (plan) {
        this.persist(plan);
      }
    }
    this.step.update((current) => current + 1);
  }

  protected back(): void {
    this.step.update((current) => Math.max(0, current - 1));
  }

  protected retake(): void {
    this.step.set(0);
  }

  protected skip(): void {
    void this.router.navigateByUrl('/dashboard');
  }

  protected finish(): void {
    void this.router.navigateByUrl('/dashboard');
  }

  protected toggleEquipment(item: Equipment): void {
    this.equipment.update((list) => (list.includes(item) ? list.filter((entry) => entry !== item) : [...list, item]));
  }

  protected isEquipmentOn(item: Equipment): boolean {
    return this.equipment().includes(item);
  }

  protected open(event: MouseEvent, link: string): void {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    void this.router.navigateByUrl(link);
  }

  private score(workout: Workout, plan: OnboardingAnswers): number {
    let points = 0;
    if (workout.goal === plan.goal) {
      points += 4;
    }
    const gap = Math.abs(LEVEL_RANK[workout.level] - LEVEL_RANK[plan.level]);
    if (gap === 0) {
      points += 3;
    } else if (gap === 1) {
      points += 1;
    }
    return points - Math.abs(workout.minutes - plan.minutes) / 5;
  }

  private readPlans(): StoredPlans {
    if (!isPlatformBrowser(this.platformId)) {
      return {};
    }
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {};
    }
    try {
      const parsed: unknown = JSON.parse(raw);
      return parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed) ? (parsed as StoredPlans) : {};
    } catch {
      return {};
    }
  }

  private persist(plan: OnboardingAnswers): void {
    const email = this.session.currentUser()?.email;
    if (!email || !isPlatformBrowser(this.platformId)) {
      return;
    }
    const plans = this.readPlans();
    plans[email] = plan;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plans));
  }
}
