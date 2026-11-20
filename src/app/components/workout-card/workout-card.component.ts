import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Workout } from '../../core/workouts/workout-library.service';

@Component({
  selector: 'app-workout-card',
  imports: [RouterLink],
  templateUrl: './workout-card.component.html',
  styleUrl: './workout-card.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorkoutCardComponent {
  readonly workout = input.required<Workout>();
  readonly saved = input(false);
  readonly toggleSaved = output<string>();
}
