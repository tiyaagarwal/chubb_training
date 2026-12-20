import { Component, inject, signal } from '@angular/core';
import {
  NavigationCancel, NavigationEnd, NavigationError, NavigationStart,
  Router, RouterLink, RouterLinkActive, RouterOutlet,
} from '@angular/router';
import { Auth } from './auth';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {

  auth = inject(Auth);

  router = inject(Router);

  // true while a navigation is in progress (the resolvers wait on purpose, so this is visible)
  loading = signal(false);

  currentRoute = signal(this.router.url);

  constructor() {

    this.router.events.subscribe(event => {

      if (event instanceof NavigationStart) {
        this.loading.set(true);
      }

      if (event instanceof NavigationEnd) {
        this.currentRoute.set(event.urlAfterRedirects);
      }

      if (
        event instanceof NavigationEnd ||
        event instanceof NavigationCancel ||
        event instanceof NavigationError
      ) {
        this.loading.set(false);
      }

    });

  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

}
