import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Workout, WorkoutLibraryService } from '../../core/workouts/workout-library.service';

@Component({
  selector: 'app-workout-result',
  imports: [RouterLink],
  templateUrl: './workout-result.component.html',
  styleUrl: './workout-result.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorkoutResultComponent {
  private readonly library = inject(WorkoutLibraryService);

  readonly workout = input.required<Workout>();

  protected equipmentLabel(): string {
    return this.library.equipmentLabel(this.workout().equipment);
  }
}
