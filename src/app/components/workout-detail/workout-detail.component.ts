import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { WorkoutLibraryService } from '../../core/workouts/workout-library.service';

@Component({
  selector: 'app-workout-detail',
  imports: [RouterLink],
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
  protected readonly exercises = computed(() => {
    const workout = this.workout();
    return workout ? this.library.exercisesFor(workout) : [];
  });

  protected equipmentLabel(): string {
    const workout = this.workout();
    return workout ? this.library.equipmentLabel(workout.equipment) : '';
  }
}
