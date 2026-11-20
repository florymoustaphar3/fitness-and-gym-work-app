import { ChangeDetectionStrategy, Component } from '@angular/core';

interface ScheduleDay {
  letter: string;
  date: string;
  today?: boolean;
}

interface ScheduleSession {
  name: string;
  time: string;
  duration: string;
}

@Component({
  selector: 'app-dashboard-schedule',
  templateUrl: './dashboard-schedule.component.html',
  styleUrl: './dashboard-schedule.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardScheduleComponent {
  protected readonly days: ScheduleDay[] = [
    { letter: 'M', date: '16' },
    { letter: 'T', date: '17' },
    { letter: 'W', date: '18' },
    { letter: 'T', date: '19', today: true },
    { letter: 'F', date: '20' },
    { letter: 'S', date: '21' },
    { letter: 'S', date: '22' },
  ];

  protected readonly sessions: ScheduleSession[] = [
    { name: 'Upper Body Strength', time: '09:00 PM', duration: '45 Min' },
    { name: 'Stretch & Recover', time: '06:30 PM', duration: '20 Min' },
  ];
}
