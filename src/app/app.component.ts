import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <nav>
      <a routerLink="/">Post List (resource)</a> |
      <a routerLink="/detail">Post Detail (rxResource)</a>
    </nav>
    <router-outlet />
  `,
})
export class AppComponent {}
