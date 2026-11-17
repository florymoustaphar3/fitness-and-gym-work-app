import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

@Component({
  selector: 'app-faq',
  templateUrl: './faq-component.html',
  styleUrl: './faq-component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FaqComponent {
  protected readonly openId = signal('what-is-fitmaker');

  protected readonly items: FaqItem[] = [
    {
      id: 'what-is-fitmaker',
      question: 'What is FitMaker and how can it help me reach my fitness goals?',
      answer:
        'FitMaker is an online fitness platform that offers personalized workout plans, expert coaching, and comprehensive nutritional guidance. Whether you are looking to lose weight, build muscle, or simply stay fit, our tailored programs and community support will help you achieve your fitness goals.',
    },
    {
      id: 'get-started',
      question: 'How do I get started with a workout plan on FitMaker?',
      answer:
        'Create an account, choose a plan that matches your goals, and complete a short profile setup. Your coach will then unlock a starter program so you can begin training right away.',
    },
    {
      id: 'custom-plan',
      question: 'What is included in the Custom Plan?',
      answer:
        'The Custom Plan includes a fully tailored workout and nutrition program, weekly check-ins with your trainer, access to all platform features, and exclusive member resources.',
    },
    {
      id: 'change-plan',
      question: 'Can I change my plan after signing up?',
      answer:
        'Yes. You can upgrade, downgrade, or switch plans from your membership settings at any time. Changes take effect on your next billing cycle unless you choose an immediate upgrade.',
    },
    {
      id: 'trainer-support',
      question: 'What kind of support can I expect from my trainer?',
      answer:
        'Your trainer provides program adjustments, form feedback, progress reviews, and ongoing accountability through scheduled check-ins and in-app messaging.',
    },
  ];

  protected toggle(id: string): void {
    this.openId.update((current) => (current === id ? '' : id));
  }

  protected isOpen(id: string): boolean {
    return this.openId() === id;
  }
}
