import { ChangeDetectionStrategy, Component, DestroyRef, computed, effect, inject, input, signal } from '@angular/core';

const PRESETS = [20, 30, 45, 60, 90, 120];

function restSeconds(label: string): number {
  const minutes = label.match(/(\d+)\s*min/i);
  if (minutes) {
    return Number(minutes[1]) * 60;
  }
  const seconds = label.match(/(\d+)\s*sec/i);
  if (seconds) {
    return Number(seconds[1]);
  }
  return 60;
}

function clock(total: number): string {
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

@Component({
  selector: 'app-rest-timer',
  templateUrl: './rest-timer.component.html',
  styleUrl: './rest-timer.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RestTimerComponent {
  private readonly destroyRef = inject(DestroyRef);
  private timerId: number | null = null;

  readonly restLabel = input('60 sec rest between sets');

  protected readonly presets = PRESETS;
  protected readonly total = signal(60);
  protected readonly remaining = signal(60);
  protected readonly running = signal(false);

  protected readonly clock = computed(() => clock(this.remaining()));
  protected readonly done = computed(() => this.remaining() === 0);
  protected readonly dial = computed(() => {
    const total = this.total();
    const left = total === 0 ? 0 : Math.round((this.remaining() / total) * 100);
    return `conic-gradient(#e3121b ${left}%, #2c2c2c 0)`;
  });

  constructor() {
    effect(() => {
      const seconds = restSeconds(this.restLabel());
      this.stop();
      this.total.set(seconds);
      this.remaining.set(seconds);
    });
    this.destroyRef.onDestroy(() => this.stop());
  }

  protected toggle(): void {
    if (this.running()) {
      this.stop();
      return;
    }
    if (this.remaining() === 0) {
      this.remaining.set(this.total());
    }
    this.running.set(true);
    this.timerId = window.setInterval(() => {
      if (this.remaining() <= 1) {
        this.remaining.set(0);
        this.stop();
        return;
      }
      this.remaining.update((value) => value - 1);
    }, 1000);
  }

  protected reset(): void {
    this.stop();
    this.remaining.set(this.total());
  }

  protected addTime(): void {
    const next = this.remaining() + 15;
    this.remaining.set(next);
    if (next > this.total()) {
      this.total.set(next);
    }
  }

  protected choose(seconds: number): void {
    this.stop();
    this.total.set(seconds);
    this.remaining.set(seconds);
  }

  private stop(): void {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    this.running.set(false);
  }
}
