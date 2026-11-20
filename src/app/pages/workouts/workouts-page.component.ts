import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { WorkoutCatalogComponent } from '../../components/workout-catalog/workout-catalog.component';
import { AppShellComponent } from '../../layout/app-shell/app-shell.component';

@Component({
  selector: 'app-workouts-page',
  imports: [AppShellComponent, WorkoutCatalogComponent],
  templateUrl: './workouts-page.component.html',
  styleUrl: './workouts-page.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorkoutsPageComponent {
  private readonly title = inject(Title);

  constructor() {
    this.title.setTitle('Workout Cards | FitMaker');
  }
}
