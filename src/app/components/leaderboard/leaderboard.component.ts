import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SessionService } from '../../core/auth/session.service';

type Period = 'week' | 'month' | 'all';

interface Standing {
  name: string;
  image: string;
  points: number;
  note: string;
}

interface Climber {
  rank: number;
  name: string;
  image: string;
  workouts: number;
  points: number;
  change: number | null;
  you?: boolean;
}

interface Board {
  range: string;
  placeScope: string;
  leaderLabel: string;
  rankLabel: string;
  membersLabel: string;
  rank: number;
  percentile: string;
  points: number;
  changeText: string;
  gap: string;
  goalLabel: string;
  goalDone: number;
  goalTotal: number;
  goalProgress: string;
  second: Standing;
  leader: Standing;
  third: Standing;
  rows: Climber[];
}

const YOU = '/images/hero-athlete.jpg';
const JOHN = '/images/trainer-john.jpg';
const MICHAEL = '/images/trainer-michael.jpg';
const SAM = '/images/trainer-sam.jpg';
const TOM = '/images/trainer-tom.jpg';

const BOARDS: Record<Period, Board> = {
  week: {
    range: 'Nov 16–22, 2026',
    placeScope: 'THIS WEEK',
    leaderLabel: 'Weekly leader',
    rankLabel: 'Your weekly rank',
    membersLabel: '248 members this week',
    rank: 4,
    percentile: "You're in the top 2%.",
    points: 2380,
    changeText: 'Up 2 places',
    gap: 'Just 140 points to reach the podium. One focused session can make the difference.',
    goalLabel: 'Complete 5 workouts this week.',
    goalDone: 4,
    goalTotal: 5,
    goalProgress: '4 / 5 workouts completed',
    second: { name: 'Chris Walker', image: JOHN, points: 2690, note: 'Consistently showing up' },
    leader: { name: 'Jordan Lee', image: MICHAEL, points: 2840, note: '8-day streak' },
    third: { name: 'Taylor Brooks', image: SAM, points: 2520, note: 'Consistently showing up' },
    rows: [
      { rank: 4, name: 'Alex Morgan', image: YOU, workouts: 4, points: 2380, change: 2, you: true },
      { rank: 5, name: 'Jamie Park', image: TOM, workouts: 4, points: 2310, change: 1 },
      { rank: 6, name: 'Sam Rivera', image: JOHN, workouts: 4, points: 2240, change: 1 },
      { rank: 7, name: 'Drew Wilson', image: MICHAEL, workouts: 3, points: 2180, change: -3 },
      { rank: 8, name: 'Charlie Kim', image: SAM, workouts: 3, points: 2110, change: null },
      { rank: 9, name: 'Morgan Reed', image: TOM, workouts: 3, points: 2050, change: 1 },
    ],
  },
  month: {
    range: 'November 2026',
    placeScope: 'THIS MONTH',
    leaderLabel: 'Monthly leader',
    rankLabel: 'Your monthly rank',
    membersLabel: '612 members this month',
    rank: 5,
    percentile: "You're in the top 5%.",
    points: 9640,
    changeText: 'Up 1 place',
    gap: 'Just 430 points to reach the podium. A strong week closes the gap.',
    goalLabel: 'Complete 20 workouts this month.',
    goalDone: 16,
    goalTotal: 20,
    goalProgress: '16 / 20 workouts completed',
    second: { name: 'Chris Walker', image: JOHN, points: 10860, note: 'Consistently showing up' },
    leader: { name: 'Jordan Lee', image: MICHAEL, points: 11240, note: '18-day streak' },
    third: { name: 'Taylor Brooks', image: SAM, points: 10070, note: 'Consistently showing up' },
    rows: [
      { rank: 5, name: 'Alex Morgan', image: YOU, workouts: 16, points: 9640, change: 1, you: true },
      { rank: 6, name: 'Jamie Park', image: TOM, workouts: 15, points: 9410, change: 2 },
      { rank: 7, name: 'Sam Rivera', image: JOHN, workouts: 14, points: 9180, change: -1 },
      { rank: 8, name: 'Drew Wilson', image: MICHAEL, workouts: 13, points: 8890, change: null },
      { rank: 9, name: 'Charlie Kim', image: SAM, workouts: 12, points: 8640, change: 1 },
      { rank: 10, name: 'Morgan Reed', image: TOM, workouts: 12, points: 8410, change: -2 },
    ],
  },
  all: {
    range: 'All time',
    placeScope: 'ALL TIME',
    leaderLabel: 'All-time leader',
    rankLabel: 'Your all-time rank',
    membersLabel: '1,240 members',
    rank: 11,
    percentile: "You're in the top 8%.",
    points: 28640,
    changeText: 'Up 4 places',
    gap: '1,200 points from the next place. Keep the streak going.',
    goalLabel: 'Stay active 4 days each week.',
    goalDone: 3,
    goalTotal: 4,
    goalProgress: '3 / 4 weeks on pace',
    second: { name: 'Chris Walker', image: JOHN, points: 41220, note: 'Consistently showing up' },
    leader: { name: 'Jordan Lee', image: MICHAEL, points: 48600, note: '42-day best streak' },
    third: { name: 'Taylor Brooks', image: SAM, points: 39840, note: 'Consistently showing up' },
    rows: [
      { rank: 11, name: 'Alex Morgan', image: YOU, workouts: 86, points: 28640, change: 4, you: true },
      { rank: 12, name: 'Jamie Park', image: TOM, workouts: 81, points: 27440, change: 1 },
      { rank: 13, name: 'Sam Rivera', image: JOHN, workouts: 77, points: 26110, change: -1 },
      { rank: 14, name: 'Drew Wilson', image: MICHAEL, workouts: 74, points: 25380, change: null },
      { rank: 15, name: 'Charlie Kim', image: SAM, workouts: 70, points: 24190, change: 2 },
      { rank: 16, name: 'Morgan Reed', image: TOM, workouts: 68, points: 23640, change: -2 },
    ],
  },
};

@Component({
  selector: 'app-leaderboard',
  imports: [RouterLink],
  templateUrl: './leaderboard.component.html',
  styleUrl: './leaderboard.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LeaderboardComponent {
  private readonly session = inject(SessionService);

  protected readonly periods: { id: Period; label: string }[] = [
    { id: 'week', label: 'This week' },
    { id: 'month', label: 'This month' },
    { id: 'all', label: 'All time' },
  ];

  protected readonly period = signal<Period>('week');
  protected readonly rulesOpen = signal(false);
  protected readonly board = computed(() => BOARDS[this.period()]);
  protected readonly youName = computed(() => this.session.currentUser()?.name || 'Alex Morgan');
  protected readonly progress = computed(() => {
    const board = this.board();
    return Math.round((board.goalDone / board.goalTotal) * 100);
  });

  protected setPeriod(period: Period): void {
    this.period.set(period);
  }

  protected toggleRules(): void {
    this.rulesOpen.update((open) => !open);
  }

  protected points(value: number): string {
    return value.toLocaleString('en-US');
  }
}
