import { Component, inject, signal, OnDestroy } from '@angular/core';
import { Subject, mergeMap, Subscription, catchError, EMPTY } from 'rxjs';
import { UserService, User } from '../user-service';

@Component({
  selector: 'app-merge-map',
  imports: [],
  templateUrl: './merge-map.html',
  styleUrl: './merge-map.css'
})
export class MergeMap implements OnDestroy {

  userService = inject(UserService);

  searchSubject = new Subject<number>();

  users = signal<User[]>([]);

  subscription: Subscription;

  constructor() {

    this.subscription = this.searchSubject.pipe(

      // mergeMap starts one request for every id and lets all of them run together.
      // switchMap would cancel the earlier request, mergeMap keeps every response.
      mergeMap(id =>
        this.userService.getUserById(id).pipe(
          catchError(err => {
            console.log('API Error:', err);
            return EMPTY;
          })
        )
      )

    ).subscribe(data => {

      // responses are added in the order they arrive, which can differ from the click order
      this.users.update(oldUsers => [...oldUsers, data]);

      console.log('Received:', data);

    });

  }

  searchUser(id: number) {

    console.log('Requesting User:', id);

    this.searchSubject.next(id);

  }

  clearUsers() {

    this.users.set([]);

  }

  ngOnDestroy() {

    this.subscription.unsubscribe();

  }

}
