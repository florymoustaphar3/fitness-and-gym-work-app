import { Injectable } from '@angular/core';

export type TrainingType = 'Strength' | 'Cardio' | 'Mobility';
export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';
export type Equipment = 'Dumbbells' | 'Barbell' | 'Resistance bands' | 'No equipment';
export type WorkoutGoal = 'Build muscle' | 'Lose fat' | 'Get stronger' | 'Move better' | 'Conditioning';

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
}

const EXERCISES: Record<TrainingType, string[]> = {
  Strength: ['Bench press', 'Dumbbell row', 'Shoulder press', 'Squat', 'Romanian deadlift', 'Lunge', 'Curl', 'Pull-up'],
  Cardio: ['Jump rope', 'Bike sprint', 'Mountain climber', 'Burpee', 'High knees', 'Rowing interval'],
  Mobility: ['Hip opener', 'Thoracic rotation', 'Couch stretch', 'Ankle rock', 'World greatest stretch', 'Breathing reset'],
};

export const WORKOUTS: Workout[] = [
  {
    id: 'upper-body-strength',
    title: 'Upper body strength',
    category: 'Strength',
    level: 'Intermediate',
    minutes: 45,
    exerciseCount: 8,
    equipment: ['Barbell', 'Dumbbells'],
    goal: 'Get stronger',
    description: 'Build balanced strength across your chest, back, shoulders and arms.',
    image: '/images/hero-athlete.jpg',
  },
  {
    id: 'dumbbell-push',
    title: 'Dumbbell push',
    category: 'Strength',
    level: 'Intermediate',
    minutes: 35,
    exerciseCount: 7,
    equipment: ['Dumbbells'],
    goal: 'Build muscle',
    description: 'A focused push session for your chest, shoulders and triceps.',
    image: '/images/blog-muscle.jpg',
  },
  {
    id: 'back-biceps',
    title: 'Back & biceps',
    category: 'Strength',
    level: 'Intermediate',
    minutes: 40,
    exerciseCount: 8,
    equipment: ['Barbell', 'Dumbbells'],
    goal: 'Build muscle',
    description: 'Train your pulling muscles with controlled rows and curls.',
    image: '/images/service-muscle.jpg',
  },
  {
    id: 'full-body-foundation',
    title: 'Full body foundation',
    category: 'Strength',
    level: 'Beginner',
    minutes: 30,
    exerciseCount: 7,
    equipment: ['Dumbbells'],
    goal: 'Get stronger',
    description: 'Learn the main lifts with lighter dumbbells and steady rest.',
    image: '/images/service-gym.jpg',
  },
  {
    id: 'leg-day',
    title: 'Leg day builder',
    category: 'Strength',
    level: 'Intermediate',
    minutes: 50,
    exerciseCount: 9,
    equipment: ['Barbell'],
    goal: 'Get stronger',
    description: 'Squat, hinge, and lunge through a longer lower-body session.',
    image: '/images/service-weight.jpg',
  },
  {
    id: 'row-power',
    title: 'Row power',
    category: 'Strength',
    level: 'Advanced',
    minutes: 42,
    exerciseCount: 8,
    equipment: ['Barbell'],
    goal: 'Get stronger',
    description: 'Heavy rows and carries for a stronger back.',
    image: '/images/trainer-michael.jpg',
  },
  {
    id: 'band-circuit',
    title: 'Band circuit',
    category: 'Strength',
    level: 'Beginner',
    minutes: 28,
    exerciseCount: 6,
    equipment: ['Resistance bands'],
    goal: 'Build muscle',
    description: 'A full-body circuit you can do with a set of bands.',
    image: '/images/service-home.jpg',
  },
  {
    id: 'hiit-express',
    title: 'HIIT express',
    category: 'Cardio',
    level: 'Advanced',
    minutes: 20,
    exerciseCount: 6,
    equipment: ['No equipment'],
    goal: 'Lose fat',
    description: 'Short intervals that keep your heart rate high.',
    image: '/images/blog-hiit.jpg',
  },
  {
    id: 'easy-spin',
    title: 'Easy spin',
    category: 'Cardio',
    level: 'Beginner',
    minutes: 30,
    exerciseCount: 5,
    equipment: ['No equipment'],
    goal: 'Conditioning',
    description: 'A steady bike session for aerobic base work.',
    image: '/images/blog-motivation.jpg',
  },
  {
    id: 'tempo-run',
    title: 'Tempo run',
    category: 'Cardio',
    level: 'Intermediate',
    minutes: 32,
    exerciseCount: 6,
    equipment: ['No equipment'],
    goal: 'Conditioning',
    description: 'Hold a strong pace, then finish with easy strides.',
    image: '/images/trainer-sam.jpg',
  },
  {
    id: 'mobility-flow',
    title: 'Mobility flow',
    category: 'Mobility',
    level: 'Intermediate',
    minutes: 20,
    exerciseCount: 6,
    equipment: ['No equipment'],
    goal: 'Move better',
    description: 'Open the hips and upper back before your next lift.',
    image: '/images/blog-home.jpg',
  },
  {
    id: 'recover-reset',
    title: 'Recover & reset',
    category: 'Mobility',
    level: 'Beginner',
    minutes: 15,
    exerciseCount: 5,
    equipment: ['No equipment'],
    goal: 'Move better',
    description: 'A short reset for tight hips, shoulders, and breathing.',
    image: '/images/blog-diet.jpg',
  },
];

@Injectable({ providedIn: 'root' })
export class WorkoutLibraryService {
  readonly workouts = WORKOUTS;

  workoutById(id: string): Workout | undefined {
    return this.workouts.find((workout) => workout.id === id);
  }

  exercisesFor(workout: Workout): string[] {
    const pool = EXERCISES[workout.category];
    return Array.from({ length: workout.exerciseCount }, (_, index) => pool[index % pool.length]);
  }

  equipmentLabel(equipment: Equipment[]): string {
    if (equipment.length === 0 || equipment.includes('No equipment')) {
      return equipment.length === 1 ? 'No equipment' : equipment.join(' & ');
    }
    return equipment.map((item, index) => (index === 0 ? item : item.toLowerCase())).join(' & ');
  }
}
