import { ChangeDetectionStrategy, Component } from '@angular/core';

interface DashboardStat {
  label: string;
  value: string;
  unit: string;
  hint: string;
  icon: 'flame' | 'steps' | 'time' | 'target';
}

@Component({
  selector: 'app-dashboard-stats',
  templateUrl: './dashboard-stats.component.html',
  styleUrl: './dashboard-stats.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardStatsComponent {
  protected readonly stats: DashboardStat[] = [
    {
      label: 'Calories Burned',
      value: '1,840',
      unit: '/ 2,200 Kcal',
      hint: '84% Of Daily Goal',
      icon: 'flame',
    },
    {
      label: 'Steps Today',
      value: '8,432',
      unit: '/ 10,000',
      hint: '1,568 Steps To Go',
      icon: 'steps',
    },
    {
      label: 'Active Minutes',
      value: '48',
      unit: '/ 60 Min',
      hint: '12 Min More To Your Goal',
      icon: 'time',
    },
    {
      label: 'Weekly Workouts',
      value: '4',
      unit: '/ 5 Sessions',
      hint: "One More, You've Got This.",
      icon: 'target',
    },
  ];
}
