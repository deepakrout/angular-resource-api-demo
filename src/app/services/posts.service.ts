import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Post, User } from '../models/post.model';

const API_BASE = 'https://jsonplaceholder.typicode.com';

@Injectable({ providedIn: 'root' })
export class PostsService {
  private http = inject(HttpClient);

  getPosts(userId?: number): Observable<Post[]> {
    const url = userId
      ? `${API_BASE}/posts?userId=${userId}`
      : `${API_BASE}/posts`;
    return this.http.get<Post[]>(url);
  }

  getPost(id: number): Observable<Post> {
    return this.http.get<Post>(`${API_BASE}/posts/${id}`);
  }

  getUser(id: number): Observable<User> {
    return this.http.get<User>(`${API_BASE}/users/${id}`);
  }

  getUsersPost(userId: number): Observable<Post[]> {
    return this.http.get<Post[]>(`${API_BASE}/posts?userId=${userId}`);
  }
}
