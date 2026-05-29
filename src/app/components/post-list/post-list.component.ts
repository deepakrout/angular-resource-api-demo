import { Component, inject, signal, resource } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostsService } from '../../services/posts.service';
import { Post } from '../../models/post.model';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './post-list.component.html',
})
export class PostListComponent {
  private postsService = inject(PostsService);

  // Reactive filter — changing this triggers an automatic reload
  selectedUserId = signal<number | undefined>(undefined);

  // resource() declaratively owns the async lifecycle
  postsResource = resource({
    request: () => ({ userId: this.selectedUserId() }),
    loader: async ({ request: { userId }, abortSignal }) => {
      // Pass the abortSignal so in-flight requests are cancelled on re-trigger
      const posts = await firstValueFrom(
        this.postsService.getPosts(userId)
      );
      return posts;
    },
  });

  // Convenient signal accessors
  posts = this.postsResource.value;
  isLoading = this.postsResource.isLoading;
  error = this.postsResource.error;

  filterByUser(userId: number | undefined): void {
    this.selectedUserId.set(userId);
  }

  retry(): void {
    this.postsResource.reload();
  }
}
