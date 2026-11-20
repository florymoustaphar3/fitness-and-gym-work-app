import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ClassScheduleComponent } from '../../components/class-schedule/class-schedule.component';
import { AppShellComponent } from '../../layout/app-shell/app-shell.component';

@Component({
  selector: 'app-class-schedule-page',
  imports: [AppShellComponent, ClassScheduleComponent],
  templateUrl: './class-schedule-page.component.html',
  styleUrl: './class-schedule-page.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClassSchedulePageComponent {
  private readonly title = inject(Title);

  constructor() {
    this.title.setTitle('Class Schedule | FitMaker');
  }
}
