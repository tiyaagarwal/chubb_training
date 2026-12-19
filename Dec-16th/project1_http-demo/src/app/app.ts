import { Component, signal } from '@angular/core';
import { UserSearch } from './user-search/user-search';
import { MergeMap } from './merge-map/merge-map';
import { Lifecycle } from './lifecycle/lifecycle';

@Component({
  imports: [UserSearch, MergeMap, Lifecycle],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('http-demo');

  show = signal(true);
  message = signal('Hello');
}
