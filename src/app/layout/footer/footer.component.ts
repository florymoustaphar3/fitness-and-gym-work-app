import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface FooterLink {
  label: string;
  path: string;
  fragment?: string;
}

interface FooterColumn {
  title: string;
  links: FooterLink[];
}

interface SocialLink {
  label: string;
  href: string;
  icon: 'facebook' | 'instagram' | 'x' | 'youtube';
}

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FooterComponent {
  protected readonly columns: FooterColumn[] = [
    {
      title: 'Company',
      links: [
        { label: 'About Us', path: '/about' },
        { label: 'Our Services', path: '/services' },
        { label: 'Careers', path: '/careers' },
        { label: 'Blog', path: '/blog' },
        { label: 'Testimonial', path: '/testimonials' },
        { label: 'Contact Us', path: '/contact' },
      ],
    },
    {
      title: 'Resource',
      links: [
        { label: 'Fitness Tools', path: '/tools' },
        { label: 'Workout Videos', path: '/videos' },
        { label: 'Nutrition Guides', path: '/nutrition' },
        { label: 'FAQ', path: '/', fragment: 'faq' },
        { label: 'Success Stories', path: '/success-stories' },
        { label: 'Membership', path: '/membership' },
      ],
    },
    {
      title: 'Programs',
      links: [
        { label: 'Weight Loss', path: '/programs/weight-loss' },
        { label: 'Building Muscles', path: '/programs/strength' },
        { label: 'Home Workout', path: '/programs/cardio' },
        { label: 'Gym Plan', path: '/programs' },
        { label: 'Our Plans', path: '/', fragment: 'plans' },
        { label: 'Fitness Group', path: '/coaching' },
      ],
    },
  ];

  protected readonly socialLinks: SocialLink[] = [
    { label: 'Facebook', href: 'https://facebook.com', icon: 'facebook' },
    { label: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
    { label: 'X', href: 'https://x.com', icon: 'x' },
    { label: 'YouTube', href: 'https://youtube.com', icon: 'youtube' },
  ];
}
