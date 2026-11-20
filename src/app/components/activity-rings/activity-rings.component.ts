import { ChangeDetectionStrategy, Component } from '@angular/core';

interface ActivityRing {
  label: string;
  value: string;
  percent: number;
}

@Component({
  selector: 'app-activity-rings',
  templateUrl: './activity-rings.component.html',
  styleUrl: './activity-rings.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ActivityRingsComponent {
  protected readonly rings: ActivityRing[] = [
    { label: 'Move', value: '1,840 kcal', percent: 84 },
    { label: 'Steps', value: '8,432', percent: 84 },
    { label: 'Active', value: '48 min', percent: 80 },
  ];

  protected dial(percent: number): string {
    return `conic-gradient(#e3121b ${percent}%, #2c2c2c 0)`;
  }
}
