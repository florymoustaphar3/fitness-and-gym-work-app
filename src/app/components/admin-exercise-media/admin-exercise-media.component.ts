import { ChangeDetectionStrategy, Component, afterNextRender, inject, signal } from '@angular/core';
import {
  ExerciseMediaItem,
  ExerciseMediaService,
  MAX_DEMO_SECONDS,
} from '../../core/exercises/exercise-media.service';

@Component({
  selector: 'app-admin-exercise-media',
  templateUrl: './admin-exercise-media.component.html',
  styleUrl: './admin-exercise-media.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminExerciseMediaComponent {
  private readonly media = inject(ExerciseMediaService);

  protected readonly maxSeconds = MAX_DEMO_SECONDS;
  protected readonly items = signal<ExerciseMediaItem[]>([]);
  protected readonly busyKey = signal<string | null>(null);
  protected readonly message = signal<string | null>(null);

  constructor() {
    afterNextRender(() => {
      void this.reload();
    });
  }

  protected async onFile(item: ExerciseMediaItem, event: Event): Promise<void> {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || !input.files?.length) {
      return;
    }
    const file = input.files[0];
    this.busyKey.set(item.key);
    this.message.set(null);
    const error = await this.media.save(item.name, file);
    input.value = '';
    this.busyKey.set(null);
    if (error) {
      this.message.set(error);
      return;
    }
    this.message.set(`Saved ${item.name}.`);
    await this.reload();
  }

  protected async remove(item: ExerciseMediaItem): Promise<void> {
    this.busyKey.set(item.key);
    this.message.set(null);
    await this.media.remove(item.name);
    this.busyKey.set(null);
    this.message.set(`Removed ${item.name}.`);
    await this.reload();
  }

  private async reload(): Promise<void> {
    this.items.set(await this.media.list());
  }
}
