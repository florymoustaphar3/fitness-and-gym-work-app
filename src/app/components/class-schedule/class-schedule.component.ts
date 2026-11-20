import { isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  PLATFORM_ID,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';

type ClassType = 'Strength' | 'Cardio' | 'Mobility';

interface GymClass {
  id: string;
  name: string;
  time: string;
  minutes: number;
  category: ClassType;
  coach: string;
  coachImage: string;
  studio: string;
  spots: number;
  workoutId: string;
}

interface DaySchedule {
  id: string;
  short: string;
  label: string;
  date: string;
  classes: GymClass[];
}

const BOOKED_KEY = 'fitmaker.bookedClasses';
const WEEKDAY_IDS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

const SAM = { coach: 'Sam Cole', coachImage: '/images/trainer-sam.jpg' };
const MICHAEL = { coach: 'Michael Harris', coachImage: '/images/trainer-michael.jpg' };
const JOHN = { coach: 'John Anderson', coachImage: '/images/trainer-john.jpg' };
const TOM = { coach: 'Tom Blake', coachImage: '/images/trainer-tom.jpg' };

function gymClass(
  id: string,
  name: string,
  time: string,
  minutes: number,
  category: ClassType,
  trainer: { coach: string; coachImage: string },
  studio: string,
  spots: number,
  workoutId: string,
): GymClass {
  return { id, name, time, minutes, category, studio, spots, workoutId, ...trainer };
}

const WEEK: DaySchedule[] = [
  {
    id: 'mon',
    short: 'Mon',
    label: 'Monday',
    date: '16 Nov',
    classes: [
      gymClass('mon-hiit', 'HIIT express', '06:15', 30, 'Cardio', MICHAEL, 'Studio A', 12, 'hiit-express'),
      gymClass('mon-upper', 'Upper body strength', '09:30', 45, 'Strength', SAM, 'Floor', 10, 'upper-body-strength'),
      gymClass('mon-flow', 'Mobility flow', '12:15', 25, 'Mobility', JOHN, 'Recovery room', 14, 'mobility-flow'),
      gymClass('mon-legs', 'Leg day builder', '18:00', 50, 'Strength', TOM, 'Studio B', 8, 'leg-day'),
    ],
  },
  {
    id: 'tue',
    short: 'Tue',
    label: 'Tuesday',
    date: '17 Nov',
    classes: [
      gymClass('tue-spin', 'Easy spin', '07:00', 40, 'Cardio', MICHAEL, 'Cycle room', 16, 'easy-spin'),
      gymClass('tue-push', 'Dumbbell push', '10:00', 40, 'Strength', SAM, 'Floor', 10, 'dumbbell-push'),
      gymClass('tue-reset', 'Recover & reset', '13:00', 20, 'Mobility', JOHN, 'Recovery room', 12, 'recover-reset'),
      gymClass('tue-full', 'Full body foundation', '18:30', 45, 'Strength', TOM, 'Studio A', 9, 'full-body-foundation'),
    ],
  },
  {
    id: 'wed',
    short: 'Wed',
    label: 'Wednesday',
    date: '18 Nov',
    classes: [
      gymClass('wed-run', 'Tempo run', '06:30', 35, 'Cardio', MICHAEL, 'Track', 20, 'tempo-run'),
      gymClass('wed-back', 'Back & biceps', '09:00', 45, 'Strength', SAM, 'Floor', 10, 'back-biceps'),
      gymClass('wed-band', 'Band circuit', '12:30', 30, 'Strength', TOM, 'Studio B', 14, 'band-circuit'),
      gymClass('wed-flow', 'Mobility flow', '17:45', 25, 'Mobility', JOHN, 'Recovery room', 11, 'mobility-flow'),
    ],
  },
  {
    id: 'thu',
    short: 'Thu',
    label: 'Thursday',
    date: '19 Nov',
    classes: [
      gymClass('thu-hiit', 'HIIT express', '06:45', 30, 'Cardio', MICHAEL, 'Studio A', 8, 'hiit-express'),
      gymClass('thu-row', 'Row power', '11:00', 40, 'Strength', SAM, 'Floor', 9, 'row-power'),
      gymClass('thu-spin', 'Easy spin', '15:30', 40, 'Cardio', MICHAEL, 'Cycle room', 12, 'easy-spin'),
      gymClass('thu-reset', 'Recover & reset', '19:00', 20, 'Mobility', JOHN, 'Recovery room', 10, 'recover-reset'),
    ],
  },
  {
    id: 'fri',
    short: 'Fri',
    label: 'Friday',
    date: '20 Nov',
    classes: [
      gymClass('fri-upper', 'Upper body strength', '07:15', 45, 'Strength', SAM, 'Floor', 7, 'upper-body-strength'),
      gymClass('fri-legs', 'Leg day builder', '12:00', 50, 'Strength', TOM, 'Studio B', 6, 'leg-day'),
      gymClass('fri-run', 'Tempo run', '16:30', 35, 'Cardio', MICHAEL, 'Track', 15, 'tempo-run'),
      gymClass('fri-flow', 'Mobility flow', '18:45', 25, 'Mobility', JOHN, 'Recovery room', 13, 'mobility-flow'),
    ],
  },
  {
    id: 'sat',
    short: 'Sat',
    label: 'Saturday',
    date: '21 Nov',
    classes: [
      gymClass('sat-full', 'Full body foundation', '08:00', 45, 'Strength', TOM, 'Studio A', 16, 'full-body-foundation'),
      gymClass('sat-spin', 'Easy spin', '09:30', 40, 'Cardio', MICHAEL, 'Cycle room', 18, 'easy-spin'),
      gymClass('sat-push', 'Dumbbell push', '11:00', 40, 'Strength', SAM, 'Floor', 12, 'dumbbell-push'),
      gymClass('sat-band', 'Band circuit', '16:00', 30, 'Strength', TOM, 'Studio B', 14, 'band-circuit'),
    ],
  },
  {
    id: 'sun',
    short: 'Sun',
    label: 'Sunday',
    date: '22 Nov',
    classes: [
      gymClass('sun-reset', 'Recover & reset', '09:00', 20, 'Mobility', JOHN, 'Recovery room', 20, 'recover-reset'),
      gymClass('sun-flow', 'Mobility flow', '10:00', 25, 'Mobility', JOHN, 'Recovery room', 16, 'mobility-flow'),
      gymClass('sun-hiit', 'HIIT express', '11:30', 30, 'Cardio', MICHAEL, 'Studio A', 10, 'hiit-express'),
      gymClass('sun-row', 'Row power', '17:00', 40, 'Strength', SAM, 'Floor', 8, 'row-power'),
    ],
  },
];

function currentDayId(): string {
  return WEEKDAY_IDS[new Date().getDay()];
}

@Component({
  selector: 'app-class-schedule',
  imports: [RouterLink],
  templateUrl: './class-schedule.component.html',
  styleUrl: './class-schedule.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClassScheduleComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly bookedIds = signal<ReadonlySet<string>>(new Set());

  protected readonly days = WEEK;
  protected readonly todayId = currentDayId();
  protected readonly selectedId = signal(this.todayId);
  protected readonly bookedOnly = signal(false);

  protected readonly day = computed(
    () => this.days.find((entry) => entry.id === this.selectedId()) ?? this.days[0],
  );

  protected readonly classes = computed(() => {
    const sessions = this.day().classes;
    return this.bookedOnly() ? sessions.filter((session) => this.bookedIds().has(session.id)) : sessions;
  });

  protected readonly bookedCount = computed(() => this.bookedIds().size);

  constructor() {
    afterNextRender(() => this.restore());
  }

  protected selectDay(id: string): void {
    this.selectedId.set(id);
  }

  protected showBooked(only: boolean): void {
    this.bookedOnly.set(only);
  }

  protected isBooked(id: string): boolean {
    return this.bookedIds().has(id);
  }

  protected spotsLeft(session: GymClass): number {
    return Math.max(0, session.spots - (this.isBooked(session.id) ? 1 : 0));
  }

  protected toggleBooking(session: GymClass): void {
    if (!this.isBooked(session.id) && session.spots === 0) {
      return;
    }
    const next = new Set(this.bookedIds());
    if (next.has(session.id)) {
      next.delete(session.id);
    } else {
      next.add(session.id);
    }
    this.bookedIds.set(next);
    this.persist();
  }

  private restore(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const raw = localStorage.getItem(BOOKED_KEY);
    if (!raw) {
      return;
    }
    try {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        this.bookedIds.set(new Set(parsed.filter((id): id is string => typeof id === 'string')));
      }
    } catch {
      localStorage.removeItem(BOOKED_KEY);
    }
  }

  private persist(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(BOOKED_KEY, JSON.stringify([...this.bookedIds()]));
    }
  }
}
