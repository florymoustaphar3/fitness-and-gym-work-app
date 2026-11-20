import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { WorkoutDetailComponent } from '../../components/workout-detail/workout-detail.component';
import { AppShellComponent } from '../../layout/app-shell/app-shell.component';

@Component({
  selector: 'app-workout-page',
  imports: [AppShellComponent, WorkoutDetailComponent],
  templateUrl: './workout-page.component.html',
  styleUrl: './workout-page.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WorkoutPageComponent {
  private readonly title = inject(Title);

  constructor() {
    this.title.setTitle('Workout Detail | FitMaker');
  }
}
