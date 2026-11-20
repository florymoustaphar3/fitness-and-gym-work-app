import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ClassBookingService, GymClass } from '../../core/classes/class-booking.service';

const WEEKDAY_IDS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

@Component({
  selector: 'app-class-schedule',
  imports: [RouterLink],
  templateUrl: './class-schedule.component.html',
  styleUrl: './class-schedule.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClassScheduleComponent {
  private readonly router = inject(Router);
  private readonly booking = inject(ClassBookingService);

  protected readonly days = this.booking.days;
  protected readonly todayId = WEEKDAY_IDS[new Date().getDay()];
  protected readonly selectedId = signal(this.todayId);
  protected readonly bookedOnly = signal(false);
  protected readonly bookedCount = this.booking.bookedCount;

  protected readonly day = computed(
    () => this.days.find((entry) => entry.id === this.selectedId()) ?? this.days[0],
  );

  protected readonly classes = computed(() => {
    const sessions = this.day().classes;
    return this.bookedOnly() ? sessions.filter((session) => this.booking.isBooked(session.id)) : sessions;
  });

  protected selectDay(id: string): void {
    this.selectedId.set(id);
  }

  protected showBooked(only: boolean): void {
    this.bookedOnly.set(only);
  }

  protected isBooked(id: string): boolean {
    return this.booking.isBooked(id);
  }

  protected spotsLeft(session: GymClass): number {
    return this.booking.spotsLeft(session);
  }

  protected openBooking(id: string): void {
    void this.router.navigate(['/classes', id]);
  }
}
