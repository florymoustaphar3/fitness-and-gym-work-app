import { ChangeDetectionStrategy, Component } from '@angular/core';

interface RecentWorkout {
  name: string;
  detail: string;
  when: string;
  image: string;
}

@Component({
  selector: 'app-recent-workouts',
  templateUrl: './recent-workouts.component.html',
  styleUrl: './recent-workouts.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RecentWorkoutsComponent {
  protected readonly workouts: RecentWorkout[] = [
    {
      name: 'Full Body Strength',
      detail: 'Strength · 30 Min',
      when: 'Yesterday',
      image: '/images/blog-muscle.jpg',
    },
    {
      name: 'HIIT & Core',
      detail: 'Cardio · 32 Min',
      when: 'Tue, Nov 17',
      image: '/images/blog-hiit.jpg',
    },
  ];
}
