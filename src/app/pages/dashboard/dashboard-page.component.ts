import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivityOverviewComponent } from '../../components/activity-overview/activity-overview.component';
import { ActivityRingsComponent } from '../../components/activity-rings/activity-rings.component';
import { DailyNutritionComponent } from '../../components/daily-nutrition/daily-nutrition.component';
import { DashboardGreetingComponent } from '../../components/dashboard-greeting/dashboard-greeting.component';
import { DashboardScheduleComponent } from '../../components/dashboard-schedule/dashboard-schedule.component';
import { DashboardStatsComponent } from '../../components/dashboard-stats/dashboard-stats.component';
import { QuickActionsComponent } from '../../components/quick-actions/quick-actions.component';
import { RecentWorkoutsComponent } from '../../components/recent-workouts/recent-workouts.component';
import { StreakCounterComponent } from '../../components/streak-counter/streak-counter.component';
import { TodayWorkoutCardComponent } from '../../components/today-workout-card/today-workout-card.component';
import { TrainerCardComponent } from '../../components/trainer-card/trainer-card.component';
import { AppShellComponent } from '../../layout/app-shell/app-shell.component';

@Component({
  selector: 'app-dashboard-page',
  imports: [
    AppShellComponent,
    DashboardGreetingComponent,
    StreakCounterComponent,
    ActivityRingsComponent,
    QuickActionsComponent,
    DashboardStatsComponent,
    TodayWorkoutCardComponent,
    DashboardScheduleComponent,
    ActivityOverviewComponent,
    DailyNutritionComponent,
    RecentWorkoutsComponent,
    TrainerCardComponent,
  ],
  templateUrl: './dashboard-page.component.html',
  styleUrl: './dashboard-page.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardPageComponent {
  private readonly title = inject(Title);

  constructor() {
    this.title.setTitle('My Dashboard | FitMaker');
  }
}
