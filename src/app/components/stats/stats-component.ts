import { ChangeDetectionStrategy, Component } from '@angular/core';

interface StatItem {
  value: string;
  label: string;
  text: string;
}

@Component({
  selector: 'app-stats',
  templateUrl: './stats-component.html',
  styleUrl: './stats-component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatsComponent {
  protected readonly stats: StatItem[] = [
    {
      value: '96%',
      label: 'Client Satisfaction',
      text: 'Our members love their results and experience.',
    },
    {
      value: '+5',
      label: 'Years Of Experience',
      text: 'Trust in our proven track record of transforming lives.',
    },
    {
      value: '+800',
      label: 'Active Members',
      text: 'Join our thriving fitness community.',
    },
    {
      value: '24/7',
      label: 'Support Available',
      text: 'Expert assistance whenever you need it.',
    },
  ];
}
