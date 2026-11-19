import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-today-workout-card',
  templateUrl: './today-workout-card.component.html',
  styleUrl: './today-workout-card.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodayWorkoutCardComponent {}
