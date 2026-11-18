import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

interface BlogPost {
  id: string;
  title: string;
  category: string;
  date?: string;
  image: string;
  link: string;
  featured?: boolean;
}

@Component({
  selector: 'app-blog-posts',
  imports: [RouterLink],
  templateUrl: './blog-posts.component.html',
  styleUrl: './blog-posts.component.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BlogPostsComponent {
  private readonly pages: BlogPost[][] = [
    [
      {
        id: 'muscle-essentials',
        title: '5 Essential Exercises For Building Muscle',
        category: 'Strength Training',
        date: 'August 14',
        image: '/images/blog-muscle.jpg',
        link: '/blog/muscle-essentials',
        featured: true,
      },
      {
        id: 'balanced-diet',
        title: 'The Ultimate Guide To A Balanced Diet',
        category: 'Nutrition',
        image: '/images/blog-diet.jpg',
        link: '/blog/balanced-diet',
      },
      {
        id: 'hiit-benefits',
        title: 'The Benefits Of HIIT Training',
        category: 'Cardio',
        image: '/images/blog-hiit.jpg',
        link: '/blog/hiit-benefits',
      },
      {
        id: 'home-workouts',
        title: 'Home Workouts For Busy People',
        category: 'Home Workouts',
        image: '/images/blog-home.jpg',
        link: '/blog/home-workouts',
      },
      {
        id: 'stay-motivated',
        title: 'How To Always Stay Motivated',
        category: 'Motivation',
        image: '/images/blog-motivation.jpg',
        link: '/blog/stay-motivated',
      },
    ],
  ];

  protected readonly pageIndex = signal(0);

  protected readonly currentPosts = computed(() => this.pages[this.pageIndex()] ?? []);

  protected readonly featuredPost = computed(
    () => this.currentPosts().find((post) => post.featured) ?? this.currentPosts()[0],
  );

  protected readonly gridPosts = computed(() =>
    this.currentPosts().filter((post) => post.id !== this.featuredPost()?.id),
  );

  protected readonly progress = computed(() => ((this.pageIndex() + 1) / this.pages.length) * 100);

  protected readonly canGoPrevious = computed(() => this.pageIndex() > 0);

  protected readonly canGoNext = computed(() => this.pageIndex() < this.pages.length - 1);

  protected previous(): void {
    this.pageIndex.update((index) => Math.max(0, index - 1));
  }

  protected next(): void {
    this.pageIndex.update((index) => Math.min(this.pages.length - 1, index + 1));
  }
}
