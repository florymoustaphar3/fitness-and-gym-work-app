import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BlogPostsComponent } from '../../components/blog-posts/blog-posts-component';
import { FaqComponent } from '../../components/faq/faq-component';
import { FitnessToolsComponent } from '../../components/fitness-tools/fitness-tools-component';
import { HeroComponent } from '../../components/hero/hero-component';
import { PersonalTrainersComponent } from '../../components/personal-trainers/personal-trainers-component';
import { PlansComponent } from '../../components/plans/plans-component';
import { ServicesComponent } from '../../components/services/services-component';
import { SignUpComponent } from '../../components/sign-up/sign-up-component';
import { StatsComponent } from '../../components/stats/stats-component';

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
  templateUrl: './home-component-page.html',
  styleUrl: './home-component-page.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponentPage {}
