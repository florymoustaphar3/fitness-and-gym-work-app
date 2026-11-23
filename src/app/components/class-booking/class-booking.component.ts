import { ChangeDetectionStrategy, Component, afterNextRender, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs';
import { ClassBookingService, ClassCategory, GymClass } from '../../core/classes/class-booking.service';

type CategoryFilter = 'All' | ClassCategory;

const CATEGORIES: CategoryFilter[] = ['All', 'Strength', 'HIIT', 'Yoga', 'Mobility'];
const WEEKDAY_IDS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

@Component({
  selector: 'app-class-booking',
  templateUrl: './class-booking.component.html',
  styleUrl: './class-booking.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClassBookingComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly booking = inject(ClassBookingService);

  protected readonly categories = CATEGORIES;
  protected readonly days = this.booking.days;

  private readonly routeClassId = toSignal(this.route.paramMap.pipe(map((params) => params.get('id'))), {
    initialValue: this.route.snapshot.paramMap.get('id'),
  });

  protected readonly category = signal<CategoryFilter>('All');
  protected readonly selectedDayId = signal(this.initialDayId());
  protected readonly selectedClassId = signal(this.initialClassId());
  protected readonly message = signal<string | null>(null);

  constructor() {
    afterNextRender(() => {
      const id = this.selectedClassId();
      if (id) {
        this.syncRoute(id);
      }
    });
  }

  protected readonly day = computed(
    () => this.days.find((entry) => entry.id === this.selectedDayId()) ?? this.days[0],
  );

  protected readonly filtered = computed(() => {
    const sessions = this.day().classes;
    const filter = this.category();
    if (filter === 'All') {
      return sessions;
    }
    return sessions.filter((session) => session.category === filter);
  });

  protected readonly featured = computed(() => {
    const list = this.filtered();
    if (list.length === 0) {
      return undefined;
    }
    const selected = list.find((session) => session.id === this.selectedClassId());
    return selected ?? list[0];
  });

  protected readonly moreClasses = computed(() => {
    const featured = this.featured();
    if (!featured) {
      return [];
    }
    return this.filtered().filter((session) => session.name !== featured.name);
  });

  protected readonly timeSlots = computed(() => {
    const featured = this.featured();
    if (!featured) {
      return [];
    }
    return this.day().classes.filter((session) => session.name === featured.name);
  });

  protected readonly booked = computed(() => {
    const featured = this.featured();
    return featured ? this.booking.isBooked(featured.id) : false;
  });

  protected readonly spots = computed(() => {
    const featured = this.featured();
    return featured ? this.booking.spotsLeft(featured) : 0;
  });

  protected selectCategory(category: CategoryFilter): void {
    this.category.set(category);
    this.message.set(null);
    const next = this.day().classes.filter((session) => category === 'All' || session.category === category);
    if (next.length > 0 && !next.some((session) => session.id === this.selectedClassId())) {
      this.selectedClassId.set(next[0].id);
      this.syncRoute(next[0].id);
    }
  }

  protected selectDay(id: string): void {
    this.selectedDayId.set(id);
    this.message.set(null);
    const day = this.days.find((entry) => entry.id === id) ?? this.days[0];
    const filter = this.category();
    const list = filter === 'All' ? day.classes : day.classes.filter((session) => session.category === filter);
    const nextId = list[0]?.id ?? day.classes[0]?.id ?? '';
    this.selectedClassId.set(nextId);
    this.syncRoute(nextId);
  }

  protected selectClass(session: GymClass): void {
    this.selectedClassId.set(session.id);
    this.message.set(null);
    this.syncRoute(session.id);
  }

  protected selectTime(session: GymClass): void {
    this.selectClass(session);
  }

  protected confirm(): void {
    const featured = this.featured();
    if (!featured) {
      return;
    }
    const error = this.booking.book(featured.id);
    this.message.set(error);
  }

  protected cancel(): void {
    const featured = this.featured();
    if (!featured) {
      return;
    }
    this.booking.cancel(featured.id);
    this.message.set(null);
  }

  protected spotsLeft(session: GymClass): number {
    return this.booking.spotsLeft(session);
  }

  protected isSelected(session: GymClass): boolean {
    return this.featured()?.id === session.id;
  }

  private initialDayId(): string {
    const fromRoute = this.route.snapshot.paramMap.get('id');
    if (fromRoute) {
      const match = this.booking.classById(fromRoute);
      if (match) {
        return match.day.id;
      }
    }
    return WEEKDAY_IDS[new Date().getDay()];
  }

  private initialClassId(): string {
    const fromRoute = this.route.snapshot.paramMap.get('id');
    if (fromRoute && this.booking.classById(fromRoute)) {
      return fromRoute;
    }
    const day = this.days.find((entry) => entry.id === this.initialDayId()) ?? this.days[0];
    return day.classes[0]?.id ?? '';
  }

  private syncRoute(id: string): void {
    if (!id) {
      return;
    }
    if (this.routeClassId() === id) {
      return;
    }
    void this.router.navigate(['/classes', id], { replaceUrl: true });
  }
}
