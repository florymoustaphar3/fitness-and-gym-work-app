import { ChangeDetectionStrategy, Component } from '@angular/core';

interface Macro {
  label: string;
  eaten: number;
  target: number;
}

@Component({
  selector: 'app-daily-nutrition',
  templateUrl: './daily-nutrition.component.html',
  styleUrl: './daily-nutrition.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DailyNutritionComponent {
  protected readonly macros: Macro[] = [
    { label: 'Protein', eaten: 112, target: 150 },
    { label: 'Carbs', eaten: 198, target: 250 },
    { label: 'Fats', eaten: 51, target: 65 },
  ];

  protected percent(macro: Macro): number {
    return Math.round((macro.eaten / macro.target) * 100);
  }
}
