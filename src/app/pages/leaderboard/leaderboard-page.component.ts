import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { LeaderboardComponent } from '../../components/leaderboard/leaderboard.component';
import { AppShellComponent } from '../../layout/app-shell/app-shell.component';

@Component({
  selector: 'app-leaderboard-page',
  imports: [AppShellComponent, LeaderboardComponent],
  templateUrl: './leaderboard-page.component.html',
  styleUrl: './leaderboard-page.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LeaderboardPageComponent {
  private readonly title = inject(Title);

  constructor() {
    this.title.setTitle('Leaderboard | FitMaker');
  }
}
