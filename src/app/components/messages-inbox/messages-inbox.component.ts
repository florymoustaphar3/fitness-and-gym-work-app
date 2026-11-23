import { ChangeDetectionStrategy, Component } from '@angular/core';

interface InboxMessage {
  id: string;
  from: string;
  preview: string;
  when: string;
  unread: boolean;
}

@Component({
  selector: 'app-messages-inbox',
  templateUrl: './messages-inbox.component.html',
  styleUrl: './messages-inbox.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MessagesInboxComponent {
  protected readonly messages: InboxMessage[] = [
    {
      id: '1',
      from: 'Sam Cole',
      preview: 'Great work on upper body today. Keep the tempo controlled on the last set.',
      when: 'Today · 2:14 PM',
      unread: true,
    },
    {
      id: '2',
      from: 'FitMaker Coach Desk',
      preview: 'Your Mobility Flow class is confirmed for Sunday at 10:00 AM.',
      when: 'Yesterday · 6:40 PM',
      unread: true,
    },
    {
      id: '3',
      from: 'Michael Harris',
      preview: 'HIIT Club spots fill fast this week. Book early if you want the noon slot.',
      when: 'Fri · 11:05 AM',
      unread: false,
    },
  ];
}
