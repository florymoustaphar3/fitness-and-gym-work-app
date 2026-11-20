import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-dashboard-greeting',
  templateUrl: './dashboard-greeting.component.html',
  styleUrl: './dashboard-greeting.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardGreetingComponent {}
