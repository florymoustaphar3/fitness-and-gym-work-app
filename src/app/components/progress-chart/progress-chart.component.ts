import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface ChartPoint {
  label: string;
  minutes: number;
  today?: boolean;
}

interface LoggedSession {
  name: string;
  when: string;
  minutes: number;
  workoutId: string;
}

const WEEK: ChartPoint[] = [
  { label: 'Mon', minutes: 42 },
  { label: 'Tue', minutes: 60 },
  { label: 'Wed', minutes: 30 },
  { label: 'Thu', minutes: 45 },
  { label: 'Fri', minutes: 0, today: true },
  { label: 'Sat', minutes: 0 },
  { label: 'Sun', minutes: 0 },
];

const MONTH: ChartPoint[] = [
  { label: 'Oct 26', minutes: 140 },
  { label: 'Nov 2', minutes: 165 },
  { label: 'Nov 9', minutes: 150 },
  { label: 'Nov 16', minutes: 177, today: true },
];

@Component({
  selector: 'app-progress-chart',
  imports: [DecimalPipe, RouterLink],
  templateUrl: './progress-chart.component.html',
  styleUrl: './progress-chart.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProgressChartComponent {
  protected readonly period = signal<'week' | 'month'>('week');

  protected readonly points = computed(() => (this.period() === 'week' ? WEEK : MONTH));
  protected readonly scaleMax = computed(() => (this.period() === 'week' ? 90 : 200));
  protected readonly total = computed(() => this.points().reduce((sum, point) => sum + point.minutes, 0));

  protected readonly sessions: LoggedSession[] = [
    { name: 'Upper body strength', when: 'Thu, 19 Nov', minutes: 45, workoutId: 'upper-body-strength' },
    { name: 'Mobility flow', when: 'Wed, 18 Nov', minutes: 30, workoutId: 'mobility-flow' },
    { name: 'HIIT express', when: 'Tue, 17 Nov', minutes: 60, workoutId: 'hiit-express' },
    { name: 'Full body foundation', when: 'Mon, 16 Nov', minutes: 42, workoutId: 'full-body-foundation' },
  ];

  protected selectPeriod(period: 'week' | 'month'): void {
    this.period.set(period);
  }

  protected height(minutes: number): number {
    return Math.round((minutes / this.scaleMax()) * 100);
  }
}
