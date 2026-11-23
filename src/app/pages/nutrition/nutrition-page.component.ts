import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { NutritionOverviewComponent } from '../../components/nutrition-overview/nutrition-overview.component';
import { AppShellComponent } from '../../layout/app-shell/app-shell.component';

@Component({
  selector: 'app-nutrition-page',
  imports: [AppShellComponent, NutritionOverviewComponent],
  templateUrl: './nutrition-page.component.html',
  styleUrl: './nutrition-page.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NutritionPageComponent {
  private readonly title = inject(Title);

  constructor() {
    this.title.setTitle('Meal Nutrition | FitMaker');
  }
}
