import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-trainer-card',
  templateUrl: './trainer-card.component.html',
  styleUrl: './trainer-card.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TrainerCardComponent {}
