import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { WorkoutFiltersComponent } from '../../components/workout-filters/workout-filters.component';
import { AppShellComponent } from '../../layout/app-shell/app-shell.component';

@Component({
  selector: 'app-workout-filters-page',
  imports: [AppShellComponent, WorkoutFiltersComponent],
  templateUrl: './workout-filters-page.component.html',
  styleUrl: './workout-filters-page.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorkoutFiltersPageComponent {
  private readonly title = inject(Title);

  constructor() {
    this.title.setTitle('Workout Filters | FitMaker');
  }
}
