import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';

type StatIcon = 'weight' | 'workouts' | 'bodyfat' | 'streak';

interface StatCard {
  label: string;
  value: string;
  note: string;
  icon: StatIcon;
  down?: boolean;
}

interface WeightPoint {
  label: string;
  kg: number;
}

interface PersonalRecord {
  lift: string;
  value: string;
  gain: string;
}

interface CalendarDay {
  day: number;
  active: boolean;
}

const WEIGHT_POINTS: WeightPoint[] = [
  { label: 'Oct 01', kg: 82 },
  { label: 'Oct 08', kg: 81.55 },
  { label: 'Oct 15', kg: 81.05 },
  { label: 'Oct 22', kg: 80.55 },
  { label: 'Nov 01', kg: 80 },
  { label: 'Nov 08', kg: 79.35 },
  { label: 'Nov 15', kg: 78.85 },
  { label: 'Nov 21', kg: 78.4 },
];

const CHART_LEFT = 44;
const CHART_RIGHT = 18;
const CHART_TOP = 22;
const CHART_BOTTOM = 28;
const CHART_WIDTH = 640;
const CHART_HEIGHT = 220;
const PLOT_WIDTH = CHART_WIDTH - CHART_LEFT - CHART_RIGHT;
const PLOT_HEIGHT = CHART_HEIGHT - CHART_TOP - CHART_BOTTOM;

const ACTIVE_DAYS = new Set([1, 3, 4, 6, 8, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21]);

@Component({
  selector: 'app-my-progress',
  imports: [DecimalPipe],
  templateUrl: './my-progress.component.html',
  styleUrl: './my-progress.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MyProgressComponent {
  protected readonly rangeLabel = 'Oct 01 - Nov 21, 2026';
  protected readonly logged = signal(false);

  protected readonly stats: StatCard[] = [
    { label: 'Current Weight', value: '78.4 Kg', note: '↓ 3.6 Kg Since Oct 01', icon: 'weight', down: true },
    { label: 'Workouts Completed', value: '32', note: '8 Sessions This Month', icon: 'workouts' },
    { label: 'Body Fat', value: '19.2%', note: '↓ 2.8 Percentage Points', icon: 'bodyfat', down: true },
    { label: 'Active Streak', value: '12 Days', note: 'Your Best Streak Yet', icon: 'streak' },
  ];

  protected readonly records: PersonalRecord[] = [
    { lift: 'Dumbbell Bench Press', value: '22.5 Kg', gain: '+ 2.5 Kg' },
    { lift: 'Barbell Curl', value: '20 Kg', gain: '+ 2.5 Kg' },
    { lift: 'Goblet Squat', value: '28 Kg', gain: '+ 4 Kg' },
  ];

  protected readonly weightPoints = WEIGHT_POINTS;
  protected readonly xLabels = ['Oct 01', 'Oct 15', 'Nov 01', 'Nov 10', 'Nov 21'];
  protected readonly yLabels = [82, 80, 78];
  protected readonly chartMin = 77.5;
  protected readonly chartMax = 82.5;
  protected readonly chartViewBox = `0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`;
  protected readonly plotLeft = CHART_LEFT;
  protected readonly plotRight = CHART_WIDTH - CHART_RIGHT;
  protected readonly plotTop = CHART_TOP;
  protected readonly plotBottom = CHART_HEIGHT - CHART_BOTTOM;

  protected readonly startKg = WEIGHT_POINTS[0].kg;
  protected readonly endKg = WEIGHT_POINTS[WEIGHT_POINTS.length - 1].kg;
  protected readonly lostKg = +(this.startKg - this.endKg).toFixed(1);
  protected readonly targetKg = 76;
  protected readonly goalLoss = 6;
  protected readonly progressPct = Math.round((this.lostKg / this.goalLoss) * 100);
  protected readonly remainingKg = +(this.endKg - this.targetKg).toFixed(1);

  protected readonly novemberDays: CalendarDay[] = Array.from({ length: 30 }, (_, index) => {
    const day = index + 1;
    return { day, active: ACTIVE_DAYS.has(day) };
  });

  protected readonly activeDayCount = ACTIVE_DAYS.size;

  protected readonly linePath = computed(() => this.buildSmoothPath(this.weightPoints));
  protected readonly areaPath = computed(() => {
    const line = this.linePath();
    const lastX = this.xFor(this.weightPoints.length - 1);
    const firstX = this.xFor(0);
    return `${line} L ${lastX} ${this.plotBottom} L ${firstX} ${this.plotBottom} Z`;
  });

  protected logProgress(): void {
    this.logged.set(true);
  }

  protected xFor(index: number): number {
    const last = this.weightPoints.length - 1;
    return last === 0 ? CHART_LEFT : CHART_LEFT + (index / last) * PLOT_WIDTH;
  }

  protected yFor(kg: number): number {
    const span = this.chartMax - this.chartMin;
    return CHART_TOP + (1 - (kg - this.chartMin) / span) * PLOT_HEIGHT;
  }

  protected xLabelAt(index: number): number {
    const last = this.xLabels.length - 1;
    return last === 0 ? CHART_LEFT : CHART_LEFT + (index / last) * PLOT_WIDTH;
  }

  private buildSmoothPath(points: WeightPoint[]): string {
    if (points.length === 0) {
      return '';
    }
    if (points.length === 1) {
      return `M ${this.xFor(0)} ${this.yFor(points[0].kg)}`;
    }

    const coords = points.map((point, index) => ({ x: this.xFor(index), y: this.yFor(point.kg) }));
    let path = `M ${coords[0].x} ${coords[0].y}`;

    for (let i = 0; i < coords.length - 1; i += 1) {
      const current = coords[i];
      const next = coords[i + 1];
      const prev = coords[i - 1] ?? current;
      const after = coords[i + 2] ?? next;
      const cp1x = current.x + (next.x - prev.x) / 6;
      const cp1y = current.y + (next.y - prev.y) / 6;
      const cp2x = next.x - (after.x - current.x) / 6;
      const cp2y = next.y - (after.y - current.y) / 6;
      path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${next.x} ${next.y}`;
    }

    return path;
  }
}
