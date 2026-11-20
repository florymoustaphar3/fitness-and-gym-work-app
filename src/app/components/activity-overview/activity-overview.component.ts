import { ChangeDetectionStrategy, Component } from '@angular/core';

interface ActivityDay {
  label: string;
  minutes: number;
  today?: boolean;
}

@Component({
  selector: 'app-activity-overview',
  templateUrl: './activity-overview.component.html',
  styleUrl: './activity-overview.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ActivityOverviewComponent {
  protected readonly scaleMax = 90;

  protected readonly days: ActivityDay[] = [
    { label: 'Mon', minutes: 42 },
    { label: 'Tue', minutes: 60 },
    { label: 'Wed', minutes: 30 },
    { label: 'Thu', minutes: 45, today: true },
    { label: 'Fri', minutes: 0 },
    { label: 'Sat', minutes: 0 },
    { label: 'Sun', minutes: 0 },
  ];

  protected height(minutes: number): number {
    return Math.round((minutes / this.scaleMax) * 100);
  }
}
