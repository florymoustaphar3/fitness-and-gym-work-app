import { ChangeDetectionStrategy, Component, afterNextRender, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { ExerciseStepComponent } from '../exercise-step/exercise-step.component';
import { RestTimerComponent } from '../rest-timer/rest-timer.component';
import { WorkoutLibraryService } from '../../core/workouts/workout-library.service';

@Component({
  selector: 'app-workout-detail',
  imports: [RouterLink, RestTimerComponent, ExerciseStepComponent],
  templateUrl: './workout-detail.component.html',
  styleUrl: './workout-detail.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorkoutDetailComponent {
  private readonly library = inject(WorkoutLibraryService);
  private readonly route = inject(ActivatedRoute);

  private readonly id = toSignal(this.route.paramMap.pipe(map((params) => params.get('id') ?? '')), {
    initialValue: this.route.snapshot.paramMap.get('id') ?? '',
  });

  protected readonly workout = computed(() => this.library.workoutById(this.id()));
  protected readonly saved = computed(() => {
    const workout = this.workout();
    return workout ? this.library.isSaved(workout.id) : false;
  });
  protected readonly calories = computed(() => {
    const workout = this.workout();
    return workout ? this.library.calorieRange(workout) : '';
  });
  protected readonly checklist = computed(() => {
    const workout = this.workout();
    return workout ? this.library.checklistFor(workout) : [];
  });
  protected readonly caution = computed(() => {
    const weighted = this.workout()?.equipment.some((item) => item === 'Dumbbells' || item === 'Barbell');
    return weighted
      ? 'Choose a weight you can control through every rep. Stop if you feel sharp pain.'
      : 'Move at a pace you can control. Stop if you feel sharp pain.';
  });
  protected readonly sessionOn = signal(false);
  protected readonly openExercise = signal<string | null>(null);
  protected readonly numberedLineup = computed(() =>
    (this.workout()?.lineup ?? []).map((exercise, index) => ({
      ...exercise,
      number: String(index + 1).padStart(2, '0'),
      key: `${exercise.name}-${index}`,
    })),
  );

  constructor() {
    afterNextRender(() => this.library.restoreSaved());
  }

  protected startSession(): void {
    this.sessionOn.set(true);
  }

  protected toggleExercise(key: string): void {
    this.openExercise.update((current) => (current === key ? null : key));
  }

  protected toggleSaved(): void {
    const workout = this.workout();
    if (workout) {
      this.library.toggleSaved(workout.id);
    }
  }
}
