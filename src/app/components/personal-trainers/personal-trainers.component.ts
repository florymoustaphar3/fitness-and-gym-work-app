import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';

interface Trainer {
  id: string;
  name: string;
  role: string;
  image: string;
  link: string;
}

@Component({
  selector: 'app-personal-trainers',
  imports: [RouterLink],
  templateUrl: './personal-trainers.component.html',
  styleUrl: './personal-trainers.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PersonalTrainersComponent {
  private readonly viewport = viewChild.required<ElementRef<HTMLElement>>('trainersViewport');

  protected readonly trainers: Trainer[] = [
    {
      id: 'sam-cole',
      name: 'Sam Cole',
      role: 'Personal Trainer',
      image: '/images/trainer-sam.jpg',
      link: '/coaching/personal',
    },
    {
      id: 'michael-harris',
      name: 'Michael Harris',
      role: 'Personal Trainer',
      image: '/images/trainer-michael.jpg',
      link: '/coaching/personal',
    },
    {
      id: 'john-anderson',
      name: 'John Anderson',
      role: 'Personal Trainer',
      image: '/images/trainer-john.jpg',
      link: '/coaching/personal',
    },
    {
      id: 'tom-blake',
      name: 'Tom Blake',
      role: 'Personal Trainer',
      image: '/images/trainer-tom.jpg',
      link: '/coaching/personal',
    },
  ];

  protected readonly activeDot = signal(0);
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

  protected goToDot(index: number): void {
    const viewport = this.viewport().nativeElement;
    const card = viewport.querySelector<HTMLElement>('.trainer-card');
    const amount = (card?.offsetWidth ?? 260) + 18;
    viewport.scrollTo({ left: index * amount, behavior: 'smooth' });
  }

  private scrollByCard(direction: -1 | 1): void {
    const viewport = this.viewport().nativeElement;
    const card = viewport.querySelector<HTMLElement>('.trainer-card');
    const amount = (card?.offsetWidth ?? 260) + 18;
    viewport.scrollBy({ left: direction * amount, behavior: 'smooth' });
  }

  private syncScrollState(): void {
    const viewport = this.viewport().nativeElement;
    const maxScroll = viewport.scrollWidth - viewport.clientWidth;
    const left = viewport.scrollLeft;
    const card = viewport.querySelector<HTMLElement>('.trainer-card');
    const amount = (card?.offsetWidth ?? 260) + 18;

    this.canGoPrevious.set(left > 4);
    this.canGoNext.set(left < maxScroll - 4);
    this.activeDot.set(Math.min(this.trainers.length - 1, Math.round(left / amount)));
  }
}
