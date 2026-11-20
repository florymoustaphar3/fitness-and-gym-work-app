import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';

export type WorkoutCategory = 'Strength' | 'Cardio' | 'Core' | 'Mobility';

export interface Workout {
  id: string;
  title: string;
  category: WorkoutCategory;
  minutes: number;
  level: string;
  exerciseCount: number;
  coach: string;
  image: string;
  saved: boolean;
}

const SAVED_KEY = 'fitmaker.savedWorkouts';

const EXERCISES: Record<WorkoutCategory, string[]> = {
  Strength: ['Bench press', 'Dumbbell row', 'Shoulder press', 'Squat', 'Romanian deadlift', 'Lunge', 'Pull-up', 'Plank hold', 'Farmer carry', 'Hip thrust'],
  Cardio: ['Jump rope', 'Bike sprint', 'Mountain climber', 'Burpee', 'High knees', 'Rowing interval', 'Skater hop', 'Battle rope'],
  Core: ['Dead bug', 'Hollow hold', 'Side plank', 'Bird dog', 'Pallof press', 'Leg raise'],
  Mobility: ['World greatest stretch', 'Hip opener', 'Thoracic rotation', 'Couch stretch', 'Breathing reset', 'Ankle rock'],
};

const SEED: Workout[] = [
  { id: 'upper-body-strength', title: 'Upper body strength', category: 'Strength', minutes: 45, level: 'Intermediate', exerciseCount: 8, coach: 'Sam Cole', image: '/images/hero-athlete.jpg', saved: true },
  { id: 'hiit-express', title: 'HIIT express', category: 'Cardio', minutes: 20, level: 'Advanced', exerciseCount: 6, coach: 'Michael Harris', image: '/images/blog-hiit.jpg', saved: false },
  { id: 'full-body-foundation', title: 'Full body foundation', category: 'Strength', minutes: 30, level: 'Beginner', exerciseCount: 7, coach: 'John Anderson', image: '/images/service-gym.jpg', saved: false },
  { id: 'core-stability', title: 'Core & stability', category: 'Core', minutes: 25, level: 'Intermediate', exerciseCount: 6, coach: 'Tom Blake', image: '/images/service-home.jpg', saved: false },
  { id: 'dumbbell-push', title: 'Dumbbell push', category: 'Strength', minutes: 35, level: 'Intermediate', exerciseCount: 7, coach: 'Sam Cole', image: '/images/blog-muscle.jpg', saved: true },
  { id: 'recover-reset', title: 'Recover & reset', category: 'Mobility', minutes: 15, level: 'All levels', exerciseCount: 5, coach: 'John Anderson', image: '/images/blog-motivation.jpg', saved: false },
  { id: 'leg-day', title: 'Leg day builder', category: 'Strength', minutes: 40, level: 'Intermediate', exerciseCount: 9, coach: 'Michael Harris', image: '/images/service-muscle.jpg', saved: false },
  { id: 'sprint-intervals', title: 'Sprint intervals', category: 'Cardio', minutes: 18, level: 'Advanced', exerciseCount: 5, coach: 'Tom Blake', image: '/images/blog-hiit.jpg', saved: true },
  { id: 'hip-opener', title: 'Hip opener flow', category: 'Mobility', minutes: 12, level: 'All levels', exerciseCount: 4, coach: 'John Anderson', image: '/images/blog-home.jpg', saved: false },
  { id: 'push-pull', title: 'Push and pull', category: 'Strength', minutes: 50, level: 'Intermediate', exerciseCount: 10, coach: 'Sam Cole', image: '/images/hero-athlete.jpg', saved: false },
  { id: 'core-burn', title: 'Core burn', category: 'Core', minutes: 20, level: 'Intermediate', exerciseCount: 6, coach: 'Tom Blake', image: '/images/service-weight.jpg', saved: false },
  { id: 'easy-spin', title: 'Easy spin', category: 'Cardio', minutes: 25, level: 'Beginner', exerciseCount: 5, coach: 'Michael Harris', image: '/images/service-gym.jpg', saved: false },
  { id: 'shoulder-press', title: 'Shoulder press', category: 'Strength', minutes: 30, level: 'Intermediate', exerciseCount: 7, coach: 'Sam Cole', image: '/images/blog-muscle.jpg', saved: false },
  { id: 'mobility-flow', title: 'Mobility flow', category: 'Mobility', minutes: 20, level: 'All levels', exerciseCount: 6, coach: 'John Anderson', image: '/images/blog-motivation.jpg', saved: true },
  { id: 'beginner-circuit', title: 'Beginner circuit', category: 'Strength', minutes: 28, level: 'Beginner', exerciseCount: 6, coach: 'Tom Blake', image: '/images/service-home.jpg', saved: false },
  { id: 'row-power', title: 'Row power', category: 'Strength', minutes: 42, level: 'Advanced', exerciseCount: 8, coach: 'Michael Harris', image: '/images/service-muscle.jpg', saved: false },
  { id: 'plank-series', title: 'Plank series', category: 'Core', minutes: 15, level: 'Intermediate', exerciseCount: 5, coach: 'Tom Blake', image: '/images/blog-home.jpg', saved: false },
  { id: 'tempo-run', title: 'Tempo run', category: 'Cardio', minutes: 30, level: 'Intermediate', exerciseCount: 6, coach: 'Sam Cole', image: '/images/blog-hiit.jpg', saved: false },
  { id: 'kettlebell', title: 'Kettlebell strength', category: 'Strength', minutes: 32, level: 'Intermediate', exerciseCount: 7, coach: 'John Anderson', image: '/images/service-weight.jpg', saved: false },
  { id: 'yoga-reset', title: 'Yoga reset', category: 'Mobility', minutes: 18, level: 'All levels', exerciseCount: 5, coach: 'John Anderson', image: '/images/blog-diet.jpg', saved: false },
  { id: 'glute-bridge', title: 'Glute bridge', category: 'Strength', minutes: 22, level: 'Beginner', exerciseCount: 6, coach: 'Sam Cole', image: '/images/service-gym.jpg', saved: false },
  { id: 'boxing-cardio', title: 'Boxing cardio', category: 'Cardio', minutes: 24, level: 'Advanced', exerciseCount: 8, coach: 'Michael Harris', image: '/images/trainer-sam.jpg', saved: false },
  { id: 'deadlift-basics', title: 'Deadlift basics', category: 'Strength', minutes: 38, level: 'Intermediate', exerciseCount: 7, coach: 'Tom Blake', image: '/images/blog-muscle.jpg', saved: false },
  { id: 'evening-stretch', title: 'Evening stretch', category: 'Mobility', minutes: 10, level: 'All levels', exerciseCount: 4, coach: 'John Anderson', image: '/images/service-home.jpg', saved: false },
];

@Injectable({ providedIn: 'root' })
export class WorkoutLibraryService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly items = signal<Workout[]>(SEED);

  readonly workouts = this.items.asReadonly();
  readonly savedCount = computed(() => this.items().filter((workout) => workout.saved).length);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.restoreSaved();
    }
  }

  workoutById(id: string): Workout | undefined {
    return this.items().find((workout) => workout.id === id);
  }

  exercisesFor(workout: Workout): string[] {
    const pool = EXERCISES[workout.category];
    return Array.from({ length: workout.exerciseCount }, (_, index) => pool[index % pool.length]);
  }

  toggleSaved(id: string): void {
    this.items.update((workouts) =>
      workouts.map((workout) => (workout.id === id ? { ...workout, saved: !workout.saved } : workout)),
    );
    this.persistSaved();
  }

  private restoreSaved(): void {
    const raw = localStorage.getItem(SAVED_KEY);
    if (!raw) {
      return;
    }
    try {
      const ids = new Set(JSON.parse(raw) as string[]);
      this.items.update((workouts) => workouts.map((workout) => ({ ...workout, saved: ids.has(workout.id) })));
    } catch {
      localStorage.removeItem(SAVED_KEY);
    }
  }

  private persistSaved(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const ids = this.items().filter((workout) => workout.saved).map((workout) => workout.id);
    localStorage.setItem(SAVED_KEY, JSON.stringify(ids));
  }
}
