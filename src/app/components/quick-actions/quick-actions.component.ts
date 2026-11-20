import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface QuickAction {
  label: string;
  fragment?: string;
  path?: string;
}

@Component({
  selector: 'app-quick-actions',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './quick-actions.component.html',
  styleUrl: './quick-actions.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuickActionsComponent {
  protected readonly actions: QuickAction[] = [
    { label: 'Start workout', fragment: 'today-workout' },
    { label: 'Log meal', fragment: 'daily-nutrition' },
    { label: 'Book class', fragment: 'your-schedule' },
    { label: 'View progress', path: '/progress' },
  ];

  protected route(action: QuickAction): string | null {
    return action.path ?? null;
  }

  protected hash(action: QuickAction): string | null {
    return action.path ? null : `#${action.fragment ?? ''}`;
  }
}
