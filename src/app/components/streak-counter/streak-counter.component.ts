import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-streak-counter',
  templateUrl: './streak-counter.component.html',
  styleUrl: './streak-counter.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StreakCounterComponent {}
