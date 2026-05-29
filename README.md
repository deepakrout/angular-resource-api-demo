# Angular Resource API Demo

A working sample project demonstrating Angular's experimental `resource()` and `rxResource()` APIs for declarative async data fetching with signals.

> **Blog post:** [Angular's Experimental Resource API: Declarative Async Data Fetching with Signals](https://habitualcs.io)

## What This Demonstrates

- `resource()` — signal-based async loader with built-in loading/error states
- `rxResource()` — Observable-based variant for RxJS users
- Reactive request parameters that auto-reload on change
- Loading skeletons and error handling patterns
- Integration with Angular's `HttpClient`

## Prerequisites

- Node.js 20+
- Angular CLI 19+
- Angular 19.x (resource API requires `>=19.0.0`)

## Setup

```bash
# Clone the repo
git clone https://github.com/deepakrout/angular-resource-api-demo.git
cd angular-resource-api-demo

# Install dependencies
npm install

# Run the dev server
ng serve
```

Open `http://localhost:4200` in your browser.

## Project Structure

```
src/
  app/
    models/
      post.model.ts          # Typed Post interface
    services/
      posts.service.ts       # HttpClient-based data service
    components/
      post-list/
        post-list.component.ts   # resource() demo
        post-list.component.html
      post-detail/
        post-detail.component.ts # rxResource() demo
        post-detail.component.html
    app.component.ts
    app.config.ts            # provideHttpClient() setup
    app.routes.ts
```

## Key Concepts

### `resource()` — Declarative Loader

```typescript
import { resource, signal } from '@angular/core';

const userId = signal(1);

const userResource = resource({
  request: () => userId(),
  loader: ({ request: id, abortSignal }) =>
    fetch(`/api/users/${id}`, { signal: abortSignal })
      .then(r => r.json())
});
```

### `rxResource()` — Observable Variant

```typescript
import { rxResource } from '@angular/core/rxjs-interop';
import { inject } from '@angular/core';

const http = inject(HttpClient);
const postId = signal(1);

const postResource = rxResource({
  request: () => postId(),
  loader: ({ request: id }) => http.get<Post>(`/api/posts/${id}`)
});
```

## License

MIT
