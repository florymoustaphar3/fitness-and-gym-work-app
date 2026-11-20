import { ChangeDetectionStrategy, Component } from '@angular/core';

interface QuickAction {
  label: string;
  fragment: string;
}

@Component({
  selector: 'app-quick-actions',
  templateUrl: './quick-actions.component.html',
  styleUrl: './quick-actions.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuickActionsComponent {
  protected readonly actions: QuickAction[] = [
    { label: 'Start workout', fragment: 'today-workout' },
    { label: 'Log meal', fragment: 'daily-nutrition' },
    { label: 'Book class', fragment: 'your-schedule' },
    { label: 'View progress', fragment: 'activity-overview' },
  ];
}
