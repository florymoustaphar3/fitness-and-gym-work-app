import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface ServiceItem {
  id: string;
  name: string;
  text: string;
  link: string;
  image: string;
  imageAlt: string;
}

@Component({
  selector: 'app-services',
  imports: [RouterLink],
  templateUrl: './services.component.html',
  styleUrl: './services.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServicesComponent {
  protected readonly services: ServiceItem[] = [
    {
      id: 'losing-weight',
      name: 'Losing Weight',
      text: 'Join our weight-loss plans. Achieve sustainable results with customized programs designed to help you burn fat and build a healthier, leaner body.',
      link: '/signup',
      image: '/images/service-weight.jpg',
      imageAlt: 'Athlete training for weight loss',
    },
    {
      id: 'building-muscle',
      name: 'Building Muscle',
      text: 'Develop strength and define your muscles with tailored programs designed to help you gain lean mass efficiently. Start your journey right now.',
      link: '/signup',
      image: '/images/service-muscle.jpg',
      imageAlt: 'Athlete building muscle',
    },
    {
      id: 'training-in-home',
      name: 'Training In Home',
      text: 'Stay fit and strong with effective home workout plans that require minimal equipment. Access a full range of plans by clicking Learn More.',
      link: '/signup',
      image: '/images/service-home.jpg',
      imageAlt: 'Athlete training at home',
    },
    {
      id: 'gym-plan',
      name: 'Gym Plan',
      text: 'Enter your details and get your plan. Maximize gym sessions with structured programs that guide you toward your fitness goals.',
      link: '/signup',
      image: '/images/service-gym.jpg',
      imageAlt: 'Athlete following a gym plan',
    },
  ];
}
