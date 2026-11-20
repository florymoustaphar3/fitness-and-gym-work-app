import { ChangeDetectionStrategy, Component } from '@angular/core';

interface PersonalRecord {
  lift: string;
  value: string;
  when: string;
}

@Component({
  selector: 'app-personal-records',
  templateUrl: './personal-records.component.html',
  styleUrl: './personal-records.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PersonalRecordsComponent {
  protected readonly records: PersonalRecord[] = [
    { lift: 'Bench press', value: '62.5 kg', when: 'Nov 12' },
    { lift: 'Back squat', value: '90 kg', when: 'Nov 8' },
    { lift: 'Deadlift', value: '110 kg', when: 'Nov 5' },
    { lift: '5 km run', value: '27:40', when: 'Nov 2' },
  ];
}
