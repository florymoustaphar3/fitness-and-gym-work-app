import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ProfileSettingsComponent } from '../../components/profile-settings/profile-settings.component';
import { AppShellComponent } from '../../layout/app-shell/app-shell.component';

@Component({
  selector: 'app-profile-page',
  imports: [AppShellComponent, ProfileSettingsComponent],
  templateUrl: './profile-page.component.html',
  styleUrl: './profile-page.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfilePageComponent {
  private readonly title = inject(Title);

  constructor() {
    this.title.setTitle('Profile Settings | FitMaker');
  }
}
