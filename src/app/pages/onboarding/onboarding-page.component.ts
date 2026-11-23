import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { OnboardingQuizComponent } from '../../components/onboarding-quiz/onboarding-quiz.component';
import { AppShellComponent } from '../../layout/app-shell/app-shell.component';

@Component({
  selector: 'app-onboarding-page',
  imports: [AppShellComponent, OnboardingQuizComponent],
  templateUrl: './onboarding-page.component.html',
  styleUrl: './onboarding-page.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OnboardingPageComponent {
  private readonly title = inject(Title);

  constructor() {
    this.title.setTitle('Set Up Your Plan | FitMaker');
  }
}
