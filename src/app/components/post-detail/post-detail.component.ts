import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { rxResource } from '@angular/core/rxjs-interop';
import { PostsService } from '../../services/posts.service';

@Component({
  selector: 'app-post-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './post-detail.component.html',
})
export class PostDetailComponent {
  private postsService = inject(PostsService);

  postId = signal(1);

  // rxResource() uses an Observable loader — ideal if you already use RxJS
  postResource = rxResource({
    request: () => this.postId(),
    loader: ({ request: id }) => this.postsService.getPost(id),
  });

  post = this.postResource.value;
  isLoading = this.postResource.isLoading;
  error = this.postResource.error;

  nextPost(): void {
    this.postId.update(id => id + 1);
  }

  prevPost(): void {
    this.postId.update(id => Math.max(1, id - 1));
  }
}
