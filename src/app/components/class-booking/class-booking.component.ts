import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs';
import { ClassBookingService } from '../../core/classes/class-booking.service';
import { SessionService } from '../../core/auth/session.service';
import { WorkoutLibraryService } from '../../core/workouts/workout-library.service';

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
  private readonly library = inject(WorkoutLibraryService);
  private readonly session = inject(SessionService);

  private readonly classId = toSignal(this.route.paramMap.pipe(map((params) => params.get('id') ?? '')), {
    initialValue: this.route.snapshot.paramMap.get('id') ?? '',
  });

  protected readonly scheduled = computed(() => this.booking.classById(this.classId()));
  protected readonly booked = computed(() => {
    const id = this.classId();
    return id ? this.booking.isBooked(id) : false;
  });
  protected readonly spots = computed(() => {
    const match = this.scheduled();
    return match ? this.booking.spotsLeft(match.session) : 0;
  });
  protected readonly memberName = computed(() => this.session.currentUser()?.name || 'Member');
  protected readonly checklist = computed(() => {
    const workout = this.library.workoutById(this.scheduled()?.session.workoutId ?? '');
    return workout ? this.library.checklistFor(workout) : ['Water bottle within reach', 'Arrive 5 minutes early'];
  });

  protected confirm(): void {
    this.booking.book(this.classId());
  }

  protected cancel(): void {
    this.booking.cancel(this.classId());
  }

  protected open(event: MouseEvent, url: string): void {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    void this.router.navigateByUrl(url);
  }
}
