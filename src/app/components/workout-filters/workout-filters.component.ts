import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  Difficulty,
  Equipment,
  TrainingType,
  WorkoutGoal,
  WorkoutLibraryService,
} from '../../core/workouts/workout-library.service';
import { WorkoutResultComponent } from '../workout-result/workout-result.component';

type SortOrder = 'recommended' | 'shortest' | 'longest';

interface FilterChip {
  id: string;
  label: string;
}

@Component({
  selector: 'app-workout-filters',
  standalone: true,
  imports: [RouterLink, WorkoutResultComponent],
  templateUrl: './workout-filters.component.html',
  styleUrl: './workout-filters.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorkoutFiltersComponent {
  private readonly library = inject(WorkoutLibraryService);

  protected readonly trainingTypes: TrainingType[] = ['Strength', 'Cardio', 'Mobility'];
  protected readonly difficulties: Difficulty[] = ['Beginner', 'Intermediate', 'Advanced'];
  protected readonly equipmentOptions: Equipment[] = ['Dumbbells', 'Barbell', 'Resistance bands', 'No equipment'];
  protected readonly goals: (WorkoutGoal | 'Any goal')[] = [
    'Any goal',
    'Build muscle',
    'Lose fat',
    'Get stronger',
    'Move better',
    'Conditioning',
  ];

  protected readonly training = signal<TrainingType | null>('Strength');
  protected readonly levels = signal<Difficulty[]>(['Intermediate']);
  protected readonly minMinutes = signal(30);
  protected readonly maxMinutes = signal(45);
  protected readonly equipment = signal<Equipment[]>(['Dumbbells', 'Barbell']);
  protected readonly goal = signal<WorkoutGoal | 'Any goal'>('Any goal');
  protected readonly sort = signal<SortOrder>('recommended');

  protected readonly activeCount = computed(() => {
    const duration = this.minMinutes() !== 15 || this.maxMinutes() !== 60 ? 1 : 0;
    const goal = this.goal() === 'Any goal' ? 0 : 1;
    return (this.training() ? 1 : 0) + this.levels().length + duration + this.equipment().length + goal;
  });

  protected readonly chips = computed<FilterChip[]>(() => {
    const chips: FilterChip[] = [];
    const training = this.training();
    if (training) {
      chips.push({ id: 'training', label: training });
    }
    for (const level of this.levels()) {
      chips.push({ id: `level:${level}`, label: level });
    }
    if (this.minMinutes() !== 15 || this.maxMinutes() !== 60) {
      chips.push({ id: 'duration', label: this.durationLabel() });
    }
    for (const item of this.equipment()) {
      chips.push({ id: `equipment:${item}`, label: item });
    }
    if (this.goal() !== 'Any goal') {
      chips.push({ id: 'goal', label: this.goal() });
    }
    return chips;
  });

  protected readonly matches = computed(() => {
    const training = this.training();
    const levels = this.levels();
    const equipment = this.equipment();
    const goal = this.goal();
    const min = this.minMinutes();
    const max = this.maxMinutes();
    let list = this.library.workouts.filter((workout) => {
      if (training && workout.category !== training) {
        return false;
      }
      if (levels.length > 0 && !levels.includes(workout.level)) {
        return false;
      }
      if (workout.minutes < min || (max < 60 && workout.minutes > max)) {
        return false;
      }
      if (equipment.length > 0 && !workout.equipment.some((item) => equipment.includes(item))) {
        return false;
      }
      return goal === 'Any goal' || workout.goal === goal;
    });
    if (this.sort() === 'shortest') {
      list = [...list].sort((left, right) => left.minutes - right.minutes);
    } else if (this.sort() === 'longest') {
      list = [...list].sort((left, right) => right.minutes - left.minutes);
    }
    return list;
  });

  protected durationLabel(): string {
    const max = this.maxMinutes() === 60 ? '60+' : String(this.maxMinutes());
    return `${this.minMinutes()} min – ${max} min`;
  }

  protected minPercent(): number {
    return ((this.minMinutes() - 15) / 45) * 100;
  }

  protected maxPercent(): number {
    return ((this.maxMinutes() - 15) / 45) * 100;
  }

  protected matchLabel(count: number): string {
    return count === 1 ? '1 workout' : `${count} workouts`;
  }

  protected chooseTraining(type: TrainingType): void {
    this.training.set(this.training() === type ? null : type);
  }

  protected toggleLevel(level: Difficulty): void {
    this.levels.update((current) =>
      current.includes(level) ? current.filter((item) => item !== level) : [...current, level],
    );
  }

  protected toggleEquipment(item: Equipment): void {
    this.equipment.update((current) =>
      current.includes(item) ? current.filter((value) => value !== item) : [...current, item],
    );
  }

  protected setMinutes(edge: 'min' | 'max', value: string): void {
    const minutes = Number(value);
    if (edge === 'min') {
      this.minMinutes.set(Math.min(minutes, this.maxMinutes()));
      return;
    }
    this.maxMinutes.set(Math.max(minutes, this.minMinutes()));
  }

  protected setGoal(value: string): void {
    this.goal.set(value as WorkoutGoal | 'Any goal');
  }

  protected setSort(value: string): void {
    if (value === 'shortest' || value === 'longest' || value === 'recommended') {
      this.sort.set(value);
    }
  }

  protected removeChip(id: string): void {
    if (id === 'training') {
      this.training.set(null);
    } else if (id === 'duration') {
      this.minMinutes.set(15);
      this.maxMinutes.set(60);
    } else if (id === 'goal') {
      this.goal.set('Any goal');
    } else if (id.startsWith('level:')) {
      this.toggleLevel(id.slice(6) as Difficulty);
    } else if (id.startsWith('equipment:')) {
      this.toggleEquipment(id.slice(10) as Equipment);
    }
  }

  protected reset(): void {
    this.training.set(null);
    this.levels.set([]);
    this.minMinutes.set(15);
    this.maxMinutes.set(60);
    this.equipment.set([]);
    this.goal.set('Any goal');
    this.sort.set('recommended');
  }

  protected showResults(): void {
    document.getElementById('workout-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
