import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';

interface QuickAction {
  label: string;
  fragment?: string;
  path?: string;
}

@Component({
  selector: 'app-quick-actions',
  templateUrl: './quick-actions.component.html',
  styleUrl: './quick-actions.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuickActionsComponent {
  private readonly router = inject(Router);

  protected readonly actions: QuickAction[] = [
    { label: 'Start workout', fragment: 'today-workout' },
    { label: 'Log meal', fragment: 'daily-nutrition' },
    { label: 'Book class', fragment: 'your-schedule' },
    { label: 'View progress', path: '/progress' },
  ];

  protected href(action: QuickAction): string {
    return action.path ?? `#${action.fragment ?? ''}`;
  }

  protected open(action: QuickAction, event: MouseEvent): void {
    if (!action.path || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    void this.router.navigateByUrl(action.path);
  }
}
