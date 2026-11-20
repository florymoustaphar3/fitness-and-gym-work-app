import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { BlogPostsComponent } from '../../components/blog-posts/blog-posts.component';
import { FaqComponent } from '../../components/faq/faq.component';
import { FitnessToolsComponent } from '../../components/fitness-tools/fitness-tools.component';
import { HeroComponent } from '../../components/hero/hero.component';
import { PersonalTrainersComponent } from '../../components/personal-trainers/personal-trainers.component';
import { PlansComponent } from '../../components/plans/plans.component';
import { ServicesComponent } from '../../components/services/services.component';
import { SignUpComponent } from '../../components/sign-up/sign-up.component';
import { StatsComponent } from '../../components/stats/stats.component';

@Component({
  selector: 'app-home-page',
  imports: [
    HeroComponent,
    StatsComponent,
    ServicesComponent,
    PlansComponent,
    FitnessToolsComponent,
    PersonalTrainersComponent,
    BlogPostsComponent,
    SignUpComponent,
    FaqComponent,
  ],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePageComponent {
  private readonly title = inject(Title);

  constructor() {
    this.title.setTitle('FitMaker');
  }
}
