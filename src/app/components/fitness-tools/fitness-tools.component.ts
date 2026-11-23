import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';

type ToolIcon = 'calorie' | 'bmi' | 'macros' | 'goals' | 'planner';

interface FitnessTool {
  id: string;
  name: string;
  link: string;
  icon: ToolIcon;
}

@Component({
  selector: 'app-fitness-tools',
  imports: [RouterLink],
  templateUrl: './fitness-tools.component.html',
  styleUrl: './fitness-tools.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FitnessToolsComponent {
  private readonly viewport = viewChild.required<ElementRef<HTMLElement>>('toolsViewport');

  protected readonly tools: FitnessTool[] = [
    {
      id: 'calorie',
      name: 'Calorie Calculator',
      link: '/tools/calorie-calculator',
      icon: 'calorie',
    },
    {
      id: 'bmi',
      name: 'Bmi Calculator',
      link: '/tools/bmi-calculator',
      icon: 'bmi',
    },
    {
      id: 'macros',
      name: 'Macro Nutrient Calculator',
      link: '/tools/macro-calculator',
      icon: 'macros',
    },
    {
      id: 'goals',
      name: 'Goal Setting Tool',
      link: '/tools/goal-setting',
      icon: 'goals',
    },
    {
      id: 'planner',
      name: 'Workout Planner',
      link: '/tools/workout-planner',
      icon: 'planner',
    },
  ];

  protected readonly progress = signal(25);
  protected readonly canGoPrevious = signal(false);
  protected readonly canGoNext = signal(true);

  constructor() {
    afterNextRender(() => this.syncScrollState());
  }

  protected previous(): void {
    this.scrollByCard(-1);
  }

  protected next(): void {
    this.scrollByCard(1);
  }

  protected onScroll(): void {
    this.syncScrollState();
  }

  private scrollByCard(direction: -1 | 1): void {
    const viewport = this.viewport().nativeElement;
    const card = viewport.querySelector<HTMLElement>('.tool-card');
    const amount = (card?.offsetWidth ?? 220) + 14;
    viewport.scrollBy({ left: direction * amount, behavior: 'smooth' });
  }

  private syncScrollState(): void {
    const viewport = this.viewport().nativeElement;
    const maxScroll = viewport.scrollWidth - viewport.clientWidth;
    const left = viewport.scrollLeft;

    this.canGoPrevious.set(left > 4);
    this.canGoNext.set(left < maxScroll - 4);

    if (maxScroll <= 0) {
      this.progress.set(100);
      return;
    }

    this.progress.set(Math.min(100, Math.max(12, ((left + viewport.clientWidth * 0.35) / viewport.scrollWidth) * 100)));
  }
}
