import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ClassBookingComponent } from '../../components/class-booking/class-booking.component';
import { AppShellComponent } from '../../layout/app-shell/app-shell.component';

@Component({
  selector: 'app-class-booking-page',
  imports: [AppShellComponent, ClassBookingComponent],
  templateUrl: './class-booking-page.component.html',
  styleUrl: './class-booking-page.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClassBookingPageComponent {
  private readonly title = inject(Title);

  constructor() {
    this.title.setTitle('Class Booking | FitMaker');
  }
}
