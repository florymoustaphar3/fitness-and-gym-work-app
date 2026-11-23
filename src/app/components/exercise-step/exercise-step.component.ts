import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { ExerciseMediaService } from '../../core/exercises/exercise-media.service';

@Component({
  selector: 'app-exercise-step',
  templateUrl: './exercise-step.component.html',
  styleUrl: './exercise-step.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExerciseStepComponent {
  private readonly media = inject(ExerciseMediaService);

  readonly name = input.required<string>();
  readonly muscle = input.required<string>();
  readonly sets = input.required<number>();
  readonly reps = input.required<string>();

  protected readonly videoUrl = signal<string | null>(null);
  protected readonly loading = signal(true);

  constructor() {
    effect(() => {
      const exerciseName = this.name();
      this.loading.set(true);
      this.videoUrl.set(null);
      void this.media.urlFor(exerciseName).then((url) => {
        if (this.name() === exerciseName) {
          this.videoUrl.set(url);
          this.loading.set(false);
        }
      });
    });
  }
}
