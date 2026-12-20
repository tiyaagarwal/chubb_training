import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Auth } from '../auth';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  auth = inject(Auth);
  router = inject(Router);
  route = inject(ActivatedRoute);

  errorMessage = signal('');

  login(username: string, password: string) {

    this.auth.login(username, password).subscribe({

      next: () => {

        // go back to the page the user wanted before the guard sent them here
        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');

        this.router.navigateByUrl(returnUrl ?? '/dashboard');

      },

      error: () => this.errorMessage.set('Login failed. Check the username and password.')

    });

  }

}
