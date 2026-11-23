import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { AdminExerciseMediaComponent } from '../../../components/admin-exercise-media/admin-exercise-media.component';
import { AppShellComponent } from '../../../layout/app-shell/app-shell.component';

@Component({
  selector: 'app-exercise-media-page',
  imports: [AppShellComponent, AdminExerciseMediaComponent],
  templateUrl: './exercise-media-page.component.html',
  styleUrl: './exercise-media-page.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExerciseMediaPageComponent {
  private readonly title = inject(Title);

  constructor() {
    this.title.setTitle('Exercise Videos | FitMaker Admin');
  }
}
