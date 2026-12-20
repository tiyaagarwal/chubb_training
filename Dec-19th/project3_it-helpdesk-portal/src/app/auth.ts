import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap, switchMap, catchError, throwError } from 'rxjs';

interface LoginResponse {
  accessToken: string;
}

interface UserProfile {
  username: string;
  firstName: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class Auth {

  http = inject(HttpClient);

  token = signal(localStorage.getItem('accessToken') ?? '');

  role = signal(localStorage.getItem('role') ?? '');

  username = signal(localStorage.getItem('username') ?? '');

  firstName = signal(localStorage.getItem('firstName') ?? '');

  isLoggedIn = computed(() => this.token() !== '');

  login(username: string, password: string) {

    return this.http.post<LoginResponse>(
      'https://dummyjson.com/auth/login',
      { username, password }
    ).pipe(

      tap(response => {

        localStorage.setItem('accessToken', response.accessToken);

        this.token.set(response.accessToken);

      }),

      switchMap(() =>

        this.http.get<UserProfile>(
          'https://dummyjson.com/auth/me'
        )

      ),

      tap(user => {

        this.role.set(user.role);

        localStorage.setItem('role', user.role);

        this.username.set(user.username);
        localStorage.setItem('username', user.username);

        this.firstName.set(user.firstName);
        localStorage.setItem('firstName', user.firstName);

      }),

      catchError(error => {

        this.logout();

        return throwError(() => error);

      })

    );

  }

  logout() {

    localStorage.removeItem('accessToken');
    localStorage.removeItem('role');
    localStorage.removeItem('username');
    localStorage.removeItem('firstName');

    this.token.set('');
    this.role.set('');
    this.username.set('');
    this.firstName.set('');

  }

}
