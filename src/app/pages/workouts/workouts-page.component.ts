import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { WorkoutFiltersComponent } from '../../components/workout-filters/workout-filters.component';
import { AppShellComponent } from '../../layout/app-shell/app-shell.component';

@Component({
  selector: 'app-workouts-page',
  imports: [AppShellComponent, WorkoutFiltersComponent],
  templateUrl: './workouts-page.component.html',
  styleUrl: './workouts-page.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorkoutsPageComponent {
  private readonly title = inject(Title);

  constructor() {
    this.title.setTitle('Workout Filters | FitMaker');
  }
}
