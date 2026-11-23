import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { MessagesInboxComponent } from '../../components/messages-inbox/messages-inbox.component';
import { AppShellComponent } from '../../layout/app-shell/app-shell.component';

@Component({
  selector: 'app-messages-page',
  imports: [AppShellComponent, MessagesInboxComponent],
  templateUrl: './messages-page.component.html',
  styleUrl: './messages-page.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MessagesPageComponent {
  private readonly title = inject(Title);

  constructor() {
    this.title.setTitle('Messages | FitMaker');
  }
}
