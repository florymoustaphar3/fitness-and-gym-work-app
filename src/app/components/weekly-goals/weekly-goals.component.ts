import { ChangeDetectionStrategy, Component } from '@angular/core';

interface WeeklyGoal {
  label: string;
  done: number;
  target: number;
  unit: string;
}

@Component({
  selector: 'app-weekly-goals',
  templateUrl: './weekly-goals.component.html',
  styleUrl: './weekly-goals.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WeeklyGoalsComponent {
  protected readonly goals: WeeklyGoal[] = [
    { label: 'Workouts', done: 4, target: 5, unit: '' },
    { label: 'Active minutes', done: 177, target: 250, unit: ' min' },
    { label: 'Steps', done: 41280, target: 70000, unit: '' },
    { label: 'Move', done: 1840, target: 2200, unit: ' kcal' },
  ];

  protected percent(goal: WeeklyGoal): number {
    return Math.min(100, Math.round((goal.done / goal.target) * 100));
  }

  protected amount(value: number): string {
    return value.toLocaleString('en-US');
  }
}
