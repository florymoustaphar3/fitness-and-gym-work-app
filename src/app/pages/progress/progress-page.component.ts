import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { MyProgressComponent } from '../../components/my-progress/my-progress.component';
import { AppShellComponent } from '../../layout/app-shell/app-shell.component';

@Component({
  selector: 'app-progress-page',
  imports: [AppShellComponent, MyProgressComponent],
  templateUrl: './progress-page.component.html',
  styleUrl: './progress-page.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProgressPageComponent {
  private readonly title = inject(Title);

  constructor() {
    this.title.setTitle('My Progress | FitMaker');
  }
}
