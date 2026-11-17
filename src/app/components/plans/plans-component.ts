import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

type BillingCycle = 'monthly' | 'annual';

interface Plan {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  features: string[];
  featured?: boolean;
}

@Component({
  selector: 'app-plans',
  imports: [RouterLink],
  templateUrl: './plans-component.html',
  styleUrl: './plans-component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlansComponent {
  protected readonly billingCycle = signal<BillingCycle>('monthly');

  protected readonly plans: Plan[] = [
    {
      id: 'pro',
      name: 'Pro Plan',
      description:
        'Our Pro Plan offers advanced workouts and personalized coaching to help you reach your goals faster. Sign up now!',
      monthlyPrice: 99,
      features: [
        'Access to all of our exercise videos',
        'Progress tracking',
        'Supportive online community',
        'Advanced, personalized workout plans',
        'Comprehensive nutrition coaching',
        'Access to advanced workout programs',
        'Body composition analysis',
      ],
    },
    {
      id: 'custom',
      name: 'Custom Plan',
      description:
        'Experience a fully tailored fitness journey with a dedicated trainer working with you one-on-one. Sign up now!',
      monthlyPrice: 149,
      featured: true,
      features: [
        'Access to all of our exercise videos',
        'Progress tracking',
        'Supportive online community',
        'Fully customized workout and nutrition plan',
        'Weekly check-ins with your trainer',
        'Access to all platform features',
        'Exclusive gear discounts',
      ],
    },
    {
      id: 'beginner',
      name: 'Beginner Plan',
      description:
        'Start your fitness journey with our Beginner Plan. Build a strong foundation with basic workouts and essential nutrition guidance.',
      monthlyPrice: 49,
      features: [
        'Access to all of our exercise videos',
        'Progress tracking',
        'Supportive online community',
        'Personalized workout plans',
        'Basic nutrition guidance',
        'Access to group fitness classes',
      ],
    },
  ];

  protected readonly displayPlans = computed(() => {
    const annual = this.billingCycle() === 'annual';

    return this.plans.map((plan) => ({
      ...plan,
      price: annual ? plan.monthlyPrice * 10 : plan.monthlyPrice,
      periodLabel: annual ? '/year' : '/month',
    }));
  });

  protected setBillingCycle(cycle: BillingCycle): void {
    this.billingCycle.set(cycle);
  }
}
