import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { PersonalRecordsComponent } from '../../components/personal-records/personal-records.component';
import { ProgressChartComponent } from '../../components/progress-chart/progress-chart.component';
import { WeeklyGoalsComponent } from '../../components/weekly-goals/weekly-goals.component';
import { AppShellComponent } from '../../layout/app-shell/app-shell.component';

@Component({
  selector: 'app-progress-page',
  imports: [AppShellComponent, ProgressChartComponent, WeeklyGoalsComponent, PersonalRecordsComponent],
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
