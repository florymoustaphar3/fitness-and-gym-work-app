import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ClassBookingService } from '../../core/classes/class-booking.service';

type CalendarView = 'today' | 'day' | 'week' | 'month';
type EventKind = 'completed' | 'planned' | 'booked' | 'recovery';

interface ScheduleDay {
  id: string;
  short: string;
  date: number;
  label: string;
}

interface ScheduleEvent {
  id: string;
  dayId: string;
  time: string;
  title: string;
  kind: EventKind;
  workoutId?: string;
  classId?: string;
}

interface WeekStat {
  label: string;
  value: string;
}

const HOURS = ['07:00', '10:00', '12:00', '18:00', '19:00'];

const WEEK_DAYS: ScheduleDay[] = [
  { id: 'mon', short: 'Mon', date: 16, label: 'Monday' },
  { id: 'tue', short: 'Tue', date: 17, label: 'Tuesday' },
  { id: 'wed', short: 'Wed', date: 18, label: 'Wednesday' },
  { id: 'thu', short: 'Thu', date: 19, label: 'Thursday' },
  { id: 'fri', short: 'Fri', date: 20, label: 'Friday' },
  { id: 'sat', short: 'Sat', date: 21, label: 'Saturday' },
  { id: 'sun', short: 'Sun', date: 22, label: 'Sunday' },
];

const EVENTS: ScheduleEvent[] = [
  { id: 'e1', dayId: 'mon', time: '07:00', title: 'HIIT Express', kind: 'completed', workoutId: 'hiit-express' },
  { id: 'e2', dayId: 'mon', time: '18:00', title: 'Full Body', kind: 'completed', workoutId: 'full-body-foundation' },
  { id: 'e3', dayId: 'wed', time: '10:00', title: 'Core & Stability', kind: 'completed', workoutId: 'mobility-flow' },
  { id: 'e4', dayId: 'thu', time: '12:00', title: 'Upper Body', kind: 'completed', workoutId: 'upper-body-strength' },
  { id: 'e5', dayId: 'fri', time: '12:00', title: 'Recovery Day', kind: 'recovery' },
  { id: 'e6', dayId: 'sat', time: '10:00', title: 'Upper Body', kind: 'planned', workoutId: 'upper-body-strength' },
  { id: 'e7', dayId: 'sun', time: '10:00', title: 'Mobility Flow', kind: 'booked', classId: 'sun-flow', workoutId: 'mobility-flow' },
];

@Component({
  selector: 'app-class-schedule',
  templateUrl: './class-schedule.component.html',
  styleUrl: './class-schedule.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClassScheduleComponent {
  private readonly router = inject(Router);
  private readonly booking = inject(ClassBookingService);

  protected readonly hours = HOURS;
  protected readonly days = WEEK_DAYS;
  protected readonly weekLabel = 'November 16–22, 2026';
  protected readonly views: CalendarView[] = ['today', 'day', 'week', 'month'];

  protected readonly view = signal<CalendarView>('week');
  protected readonly focusDayId = signal('sat');
  protected readonly added = signal(false);
  protected readonly synced = signal(false);

  protected readonly stats: WeekStat[] = [
    { label: 'Workouts Complete', value: '4 / 5' },
    { label: 'Class Booked', value: '1' },
    { label: 'Recovery Day', value: '1' },
    { label: 'Min Active This Week', value: '177' },
  ];

  protected readonly focusDay = computed(
    () => this.days.find((day) => day.id === this.focusDayId()) ?? this.days[5],
  );

  protected readonly todayEvent = computed(
    () => EVENTS.find((event) => event.dayId === this.focusDayId() && event.kind !== 'recovery') ?? EVENTS[5],
  );

  protected readonly upNext = computed(() => {
    const focusIndex = this.days.findIndex((day) => day.id === this.focusDayId());
    return (
      EVENTS.find((event) => {
        const dayIndex = this.days.findIndex((day) => day.id === event.dayId);
        return dayIndex > focusIndex && (event.kind === 'booked' || event.kind === 'planned');
      }) ?? EVENTS[6]
    );
  });

  protected readonly upNextDay = computed(() => {
    const next = this.upNext();
    return this.days.find((day) => day.id === next.dayId) ?? this.days[6];
  });

  protected readonly bookedCount = this.booking.bookedCount;

  protected onViewSelect(next: CalendarView): void {
    if (next === 'today') {
      this.jumpToday();
      return;
    }
    this.view.set(next);
    if (next === 'day') {
      this.focusDayId.set('sat');
    }
  }

  protected shiftWeek(direction: -1 | 1): void {
    const index = this.days.findIndex((day) => day.id === this.focusDayId());
    const next = this.days[Math.min(this.days.length - 1, Math.max(0, index + direction))];
    this.focusDayId.set(next.id);
  }

  protected jumpToday(): void {
    this.focusDayId.set('sat');
    this.view.set('week');
  }

  protected eventsFor(dayId: string, time: string): ScheduleEvent[] {
    return EVENTS.filter((event) => event.dayId === dayId && event.time === time);
  }

  protected openEvent(event: ScheduleEvent): void {
    if (event.classId) {
      void this.router.navigate(['/classes', event.classId]);
      return;
    }
    if (event.workoutId) {
      void this.router.navigate(['/workouts', event.workoutId]);
    }
  }

  protected openTodayWorkout(): void {
    const event = this.todayEvent();
    if (event.workoutId) {
      void this.router.navigate(['/workouts', event.workoutId]);
    }
  }

  protected manageBooking(): void {
    const next = this.upNext();
    if (next.classId) {
      void this.router.navigate(['/classes', next.classId]);
      return;
    }
    void this.router.navigateByUrl('/classes');
  }

  protected addWorkout(): void {
    this.added.set(true);
    void this.router.navigateByUrl('/workouts');
  }

  protected connectCalendar(): void {
    this.synced.set(true);
  }

  protected kindLabel(kind: EventKind): string {
    switch (kind) {
      case 'completed':
        return 'Done';
      case 'planned':
        return 'Plan';
      case 'booked':
        return 'Class';
      case 'recovery':
        return 'Rest';
    }
  }
}
