import { ChangeDetectionStrategy, Component, afterNextRender, computed, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TrainingType, Workout, WorkoutLibraryService } from '../../core/workouts/workout-library.service';
import { WorkoutCardComponent } from '../workout-card/workout-card.component';

type WorkoutChip = 'all' | TrainingType | 'saved';
type WorkoutSort = 'recommended' | 'shortest' | 'longest';

@Component({
  selector: 'app-workout-catalog',
  imports: [RouterLink, WorkoutCardComponent],
  templateUrl: './workout-catalog.component.html',
  styleUrl: './workout-catalog.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorkoutCatalogComponent {
  private readonly library = inject(WorkoutLibraryService);
  private readonly pageSize = 6;

  protected readonly chips: { id: WorkoutChip; label: string }[] = [
    { id: 'all', label: 'All workouts' },
    { id: 'Strength', label: 'Strength' },
    { id: 'Cardio', label: 'Cardio' },
    { id: 'Mobility', label: 'Mobility' },
  ];

  protected readonly query = signal('');
  protected readonly chip = signal<WorkoutChip>('all');
  protected readonly sort = signal<WorkoutSort>('recommended');
  protected readonly page = signal(1);
  protected readonly savedCount = this.library.savedCount;

  constructor() {
    afterNextRender(() => this.library.restoreSaved());
    effect(() => {
      const count = this.pageCount();
      if (this.page() > count) {
        this.page.set(count);
      }
    });
  }

  private readonly filtered = computed(() => {
    const query = this.query().trim().toLowerCase();
    const chip = this.chip();
    let list = this.library.workouts.filter((workout) => {
      if (chip === 'saved') {
        return this.library.isSaved(workout.id);
      }
      if (chip !== 'all' && workout.category !== chip) {
        return false;
      }
      if (!query) {
        return true;
      }
      const equipment = workout.equipment.join(' ');
      const muscles = workout.lineup.map((exercise) => `${exercise.name} ${exercise.muscle}`).join(' ');
      const haystack = `${workout.title} ${workout.category} ${workout.coach.name} ${workout.level} ${equipment} ${muscles}`.toLowerCase();
      return haystack.includes(query);
    });
    if (this.sort() === 'shortest') {
      list = [...list].sort((left, right) => left.minutes - right.minutes);
    } else if (this.sort() === 'longest') {
      list = [...list].sort((left, right) => right.minutes - left.minutes);
    }
    return list;
  });

  protected readonly total = computed(() => this.filtered().length);
  protected readonly pageCount = computed(() => Math.max(1, Math.ceil(this.total() / this.pageSize)));
  protected readonly pages = computed(() => Array.from({ length: this.pageCount() }, (_, index) => index + 1));
  protected readonly visible = computed(() => {
    const start = (this.page() - 1) * this.pageSize;
    return this.filtered().slice(start, start + this.pageSize);
  });
  protected readonly rangeLabel = computed(() => {
    const total = this.total();
    if (total === 0) {
      return 'Showing 0 workouts';
    }
    const start = (this.page() - 1) * this.pageSize + 1;
    const end = Math.min(this.page() * this.pageSize, total);
    return `Showing ${start}–${end} of ${total} workouts`;
  });

  protected setQuery(value: string): void {
    this.query.set(value);
    this.page.set(1);
  }

  protected setChip(chip: WorkoutChip): void {
    this.chip.set(chip);
    this.page.set(1);
  }

  protected setSort(value: string): void {
    if (value === 'shortest' || value === 'longest' || value === 'recommended') {
      this.sort.set(value);
      this.page.set(1);
    }
  }

  protected isSaved(id: string): boolean {
    return this.library.isSaved(id);
  }

  protected toggleSaved(id: string): void {
    this.library.toggleSaved(id);
  }

  protected goTo(page: number): void {
    this.page.set(Math.min(Math.max(page, 1), this.pageCount()));
  }

  protected trackWorkout(_index: number, workout: Workout): string {
    return workout.id;
  }
}
