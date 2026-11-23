import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';

export type TrainingType = 'Strength' | 'Cardio' | 'Mobility';
export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';
export type Equipment = 'Dumbbells' | 'Barbell' | 'Kettlebells' | 'Resistance bands' | 'No equipment';
export type WorkoutGoal = 'Build muscle' | 'Lose fat' | 'Get stronger' | 'Move better' | 'Conditioning';

export interface Coach {
  name: string;
  specialty: string;
  image: string;
}

export interface LineupExercise {
  name: string;
  muscle: string;
  sets: number;
  reps: string;
}

export interface Workout {
  id: string;
  title: string;
  category: TrainingType;
  level: Difficulty;
  minutes: number;
  exerciseCount: number;
  equipment: Equipment[];
  goal: WorkoutGoal;
  description: string;
  image: string;
  focus: string;
  restLabel: string;
  coach: Coach;
  lineup: LineupExercise[];
}

type WorkoutSeed = Omit<Workout, 'exerciseCount'>;

const SAVED_KEY = 'fitmaker.savedWorkouts';

const SAM: Coach = { name: 'Sam Cole', specialty: 'Strength & conditioning', image: '/images/trainer-sam.jpg' };
const MICHAEL: Coach = { name: 'Michael Harris', specialty: 'HIIT & conditioning', image: '/images/trainer-michael.jpg' };
const JOHN: Coach = { name: 'John Anderson', specialty: 'Mobility & recovery', image: '/images/trainer-john.jpg' };
const TOM: Coach = { name: 'Tom Blake', specialty: 'Powerlifting & form', image: '/images/trainer-tom.jpg' };

const ex = (name: string, muscle: string, sets: number, reps: string): LineupExercise => ({
  name,
  muscle,
  sets,
  reps,
});

const SEEDS: WorkoutSeed[] = [
  {
    id: 'kettlebell',
    title: 'Kettlebell strength',
    category: 'Strength',
    level: 'Intermediate',
    minutes: 32,
    equipment: ['Kettlebells'],
    goal: 'Get stronger',
    description: 'Build power and control with swings, squats, and presses using one kettlebell.',
    image: '/images/service-gym.jpg',
    focus: 'Full body',
    restLabel: '45 sec rest between sets',
    coach: JOHN,
    lineup: [
      ex('Kettlebell swing', 'Posterior chain', 4, '12'),
      ex('Goblet squat', 'Quads', 3, '10'),
      ex('Kettlebell row', 'Back', 3, '12 each'),
      ex('Kettlebell clean', 'Full body', 3, '8 each'),
      ex('Kettlebell press', 'Shoulders', 3, '8 each'),
      ex('Kettlebell deadlift', 'Hamstrings', 3, '10'),
      ex('Turkish get-up', 'Core', 3, '3 each'),
    ],
  },
  {
    id: 'upper-body-strength',
    title: 'Upper body strength',
    category: 'Strength',
    level: 'Intermediate',
    minutes: 45,
    equipment: ['Barbell', 'Dumbbells'],
    goal: 'Get stronger',
    description: 'Build a stronger, more balanced upper body with a focused session for your chest, back, shoulders and arms.',
    image: '/images/hero-athlete.jpg',
    focus: 'Upper body',
    restLabel: '60 sec rest between sets',
    coach: SAM,
    lineup: [
      ex('Dumbbell bench press', 'Chest', 3, '10'),
      ex('One-arm dumbbell row', 'Back', 3, '12 each'),
      ex('Standing barbell curl', 'Biceps', 3, '12'),
      ex('Hammer curl', 'Biceps', 3, '12'),
      ex('Seated shoulder press', 'Shoulders', 3, '10'),
      ex('Lateral raise', 'Shoulders', 3, '12'),
      ex('Overhead triceps extension', 'Triceps', 3, '12'),
      ex('Rear delt fly', 'Shoulders', 3, '15'),
    ],
  },
  {
    id: 'dumbbell-push',
    title: 'Dumbbell push',
    category: 'Strength',
    level: 'Intermediate',
    minutes: 35,
    equipment: ['Dumbbells'],
    goal: 'Build muscle',
    description: 'A focused push session for your chest, shoulders and triceps.',
    image: '/images/blog-muscle.jpg',
    focus: 'Push',
    restLabel: '60 sec rest between sets',
    coach: SAM,
    lineup: [
      ex('Incline dumbbell press', 'Chest', 4, '10'),
      ex('Flat dumbbell press', 'Chest', 3, '12'),
      ex('Seated shoulder press', 'Shoulders', 3, '10'),
      ex('Lateral raise', 'Shoulders', 3, '15'),
      ex('Triceps kickback', 'Triceps', 3, '12'),
      ex('Overhead triceps extension', 'Triceps', 3, '12'),
      ex('Push-up', 'Chest', 2, 'Max'),
    ],
  },
  {
    id: 'back-biceps',
    title: 'Back & biceps',
    category: 'Strength',
    level: 'Intermediate',
    minutes: 40,
    equipment: ['Barbell', 'Dumbbells'],
    goal: 'Build muscle',
    description: 'Train your pulling muscles with controlled rows and curls.',
    image: '/images/service-muscle.jpg',
    focus: 'Back & biceps',
    restLabel: '60 sec rest between sets',
    coach: MICHAEL,
    lineup: [
      ex('Pull-up', 'Back', 3, '8'),
      ex('Barbell bent-over row', 'Back', 4, '10'),
      ex('One-arm dumbbell row', 'Back', 3, '12 each'),
      ex('Dumbbell pullover', 'Back', 3, '12'),
      ex('Standing barbell curl', 'Biceps', 3, '12'),
      ex('Hammer curl', 'Biceps', 3, '12'),
      ex('Rear delt fly', 'Shoulders', 3, '15'),
      ex('Dumbbell shrug', 'Traps', 3, '12'),
    ],
  },
  {
    id: 'full-body-foundation',
    title: 'Full body foundation',
    category: 'Strength',
    level: 'Beginner',
    minutes: 30,
    equipment: ['Dumbbells'],
    goal: 'Get stronger',
    description: 'Learn the main lifts with lighter dumbbells and steady rest.',
    image: '/images/service-gym.jpg',
    focus: 'Full body',
    restLabel: '90 sec rest between sets',
    coach: JOHN,
    lineup: [
      ex('Goblet squat', 'Legs', 3, '10'),
      ex('Dumbbell bench press', 'Chest', 3, '10'),
      ex('One-arm dumbbell row', 'Back', 3, '10 each'),
      ex('Dumbbell Romanian deadlift', 'Hamstrings', 3, '10'),
      ex('Seated shoulder press', 'Shoulders', 2, '10'),
      ex('Reverse lunge', 'Legs', 2, '8 each'),
      ex('Plank hold', 'Core', 3, '30 sec'),
    ],
  },
  {
    id: 'leg-day',
    title: 'Leg day builder',
    category: 'Strength',
    level: 'Intermediate',
    minutes: 50,
    equipment: ['Barbell'],
    goal: 'Get stronger',
    description: 'Squat, hinge, and lunge through a longer lower-body session.',
    image: '/images/service-weight.jpg',
    focus: 'Lower body',
    restLabel: '90 sec rest between sets',
    coach: TOM,
    lineup: [
      ex('Barbell back squat', 'Quads', 4, '8'),
      ex('Romanian deadlift', 'Hamstrings', 4, '10'),
      ex('Front squat', 'Quads', 3, '8'),
      ex('Walking lunge', 'Glutes', 3, '10 each'),
      ex('Hip thrust', 'Glutes', 3, '12'),
      ex('Good morning', 'Hamstrings', 3, '12'),
      ex('Single-leg RDL', 'Hamstrings', 3, '8 each'),
      ex('Standing calf raise', 'Calves', 4, '15'),
      ex('Plank hold', 'Core', 3, '45 sec'),
    ],
  },
  {
    id: 'row-power',
    title: 'Row power',
    category: 'Strength',
    level: 'Advanced',
    minutes: 42,
    equipment: ['Barbell'],
    goal: 'Get stronger',
    description: 'Heavy rows and carries for a stronger back.',
    image: '/images/trainer-michael.jpg',
    focus: 'Back',
    restLabel: '2 min rest between sets',
    coach: TOM,
    lineup: [
      ex('Barbell bent-over row', 'Back', 5, '5'),
      ex('Pendlay row', 'Back', 4, '6'),
      ex('Barbell deadlift', 'Posterior chain', 3, '5'),
      ex('Barbell shrug', 'Traps', 3, '10'),
      ex('Barbell curl', 'Biceps', 3, '8'),
      ex('Close-grip bench press', 'Triceps', 3, '8'),
      ex('Barbell good morning', 'Hamstrings', 3, '10'),
      ex('Barbell front rack carry', 'Core', 3, '40 m'),
    ],
  },
  {
    id: 'band-circuit',
    title: 'Band circuit',
    category: 'Strength',
    level: 'Beginner',
    minutes: 28,
    equipment: ['Resistance bands'],
    goal: 'Build muscle',
    description: 'A full-body circuit you can do with a set of bands.',
    image: '/images/service-home.jpg',
    focus: 'Full body',
    restLabel: '45 sec rest between sets',
    coach: JOHN,
    lineup: [
      ex('Band squat', 'Legs', 3, '12'),
      ex('Band chest press', 'Chest', 3, '12'),
      ex('Band row', 'Back', 3, '12'),
      ex('Band lateral walk', 'Glutes', 3, '10 each'),
      ex('Band overhead press', 'Shoulders', 3, '10'),
      ex('Band glute bridge', 'Glutes', 3, '15'),
    ],
  },
  {
    id: 'hiit-express',
    title: 'HIIT express',
    category: 'Cardio',
    level: 'Advanced',
    minutes: 20,
    equipment: ['No equipment'],
    goal: 'Lose fat',
    description: 'Short intervals that keep your heart rate high.',
    image: '/images/blog-hiit.jpg',
    focus: 'Conditioning',
    restLabel: '20 sec rest between rounds',
    coach: MICHAEL,
    lineup: [
      ex('Burpee', 'Full body', 4, '40 sec'),
      ex('Mountain climber', 'Core', 4, '40 sec'),
      ex('Jump squat', 'Legs', 4, '40 sec'),
      ex('High knees', 'Cardio', 4, '40 sec'),
      ex('Push-up', 'Chest', 4, '40 sec'),
      ex('Skater hop', 'Legs', 4, '40 sec'),
    ],
  },
  {
    id: 'easy-spin',
    title: 'Easy spin',
    category: 'Cardio',
    level: 'Beginner',
    minutes: 30,
    equipment: ['No equipment'],
    goal: 'Conditioning',
    description: 'A steady bike session for aerobic base work.',
    image: '/images/blog-motivation.jpg',
    focus: 'Cardio',
    restLabel: 'Easy spin between efforts',
    coach: MICHAEL,
    lineup: [
      ex('Easy spin warm-up', 'Legs', 1, '5 min'),
      ex('Steady spin', 'Legs', 1, '18 min'),
      ex('Seated climb', 'Legs', 3, '1 min'),
      ex('Easy spin recovery', 'Legs', 1, '4 min'),
      ex('Hip flexor stretch', 'Hips', 1, '2 min'),
    ],
  },
  {
    id: 'tempo-run',
    title: 'Tempo run',
    category: 'Cardio',
    level: 'Intermediate',
    minutes: 32,
    equipment: ['No equipment'],
    goal: 'Conditioning',
    description: 'Hold a strong pace, then finish with easy strides.',
    image: '/images/trainer-sam.jpg',
    focus: 'Cardio',
    restLabel: '60 sec walk between strides',
    coach: SAM,
    lineup: [
      ex('Easy jog warm-up', 'Full body', 1, '8 min'),
      ex('Tempo run', 'Legs', 1, '15 min'),
      ex('Strides', 'Legs', 6, '20 sec'),
      ex('Easy jog recovery', 'Legs', 1, '5 min'),
      ex('Calf raise', 'Calves', 2, '15'),
      ex('Hip flexor stretch', 'Hips', 1, '2 min'),
    ],
  },
  {
    id: 'mobility-flow',
    title: 'Mobility flow',
    category: 'Mobility',
    level: 'Intermediate',
    minutes: 20,
    equipment: ['No equipment'],
    goal: 'Move better',
    description: 'Open the hips and upper back before your next lift.',
    image: '/images/blog-home.jpg',
    focus: 'Mobility',
    restLabel: '30 sec rest between sets',
    coach: JOHN,
    lineup: [
      ex("World's greatest stretch", 'Full body', 2, '5 each'),
      ex('Couch stretch', 'Hips', 2, '60 sec each'),
      ex('Thoracic rotation', 'Upper back', 2, '8 each'),
      ex('Cat-cow', 'Spine', 2, '10'),
      ex('Hip 90/90 switch', 'Hips', 2, '8 each'),
      ex("Child's pose", 'Back', 1, '60 sec'),
    ],
  },
  {
    id: 'recover-reset',
    title: 'Recover & reset',
    category: 'Mobility',
    level: 'Beginner',
    minutes: 15,
    equipment: ['No equipment'],
    goal: 'Move better',
    description: 'A short reset for tight hips, shoulders, and breathing.',
    image: '/images/blog-diet.jpg',
    focus: 'Recovery',
    restLabel: '30 sec rest between sets',
    coach: JOHN,
    lineup: [
      ex('Box breathing', 'Breathing', 1, '3 min'),
      ex('Doorway chest stretch', 'Chest', 2, '30 sec each'),
      ex('Neck and shoulder roll', 'Shoulders', 2, '10 each'),
      ex('Standing hamstring stretch', 'Hamstrings', 2, '30 sec each'),
      ex("Child's pose", 'Back', 1, '2 min'),
    ],
  },
];

export const WORKOUTS: Workout[] = SEEDS.map((seed) => ({
  ...seed,
  exerciseCount: seed.lineup.length,
}));

@Injectable({ providedIn: 'root' })
export class WorkoutLibraryService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly savedIds = signal<ReadonlySet<string>>(new Set());
  readonly savedCount = computed(() => this.savedIds().size);
  readonly workouts = WORKOUTS;

  workoutById(id: string): Workout | undefined {
    return this.workouts.find((workout) => workout.id === id);
  }

  equipmentLabel(equipment: Equipment[]): string {
    if (equipment.length === 0 || equipment.includes('No equipment')) {
      return equipment.length === 1 ? 'No equipment' : equipment.join(' & ');
    }
    return equipment.map((item, index) => (index === 0 ? item : item.toLowerCase())).join(' & ');
  }

  calorieRange(workout: Workout): string {
    const low = Math.round((workout.minutes * 6.2) / 10) * 10;
    const high = Math.round((workout.minutes * 7.8) / 10) * 10;
    return `${low}–${high} kcal`;
  }

  checklistFor(workout: Workout): string[] {
    const bodyweight = workout.equipment.includes('No equipment');
    const gear = bodyweight
      ? 'Clear floor space ready'
      : `${this.equipmentLabel(workout.equipment).replace(' & ', ' and ')} ready`;
    const spot = bodyweight ? 'Exercise mat nearby' : 'Bench and exercise mat nearby';
    return [gear, spot, 'Water bottle within reach'];
  }

  restoreSaved(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const raw = localStorage.getItem(SAVED_KEY);
    if (!raw) {
      return;
    }
    try {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        this.savedIds.set(new Set(parsed.filter((id): id is string => typeof id === 'string')));
      }
    } catch {
      localStorage.removeItem(SAVED_KEY);
    }
  }

  isSaved(id: string): boolean {
    return this.savedIds().has(id);
  }

  toggleSaved(id: string): void {
    const next = new Set(this.savedIds());
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    this.savedIds.set(next);
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(SAVED_KEY, JSON.stringify([...next]));
    }
  }
}
