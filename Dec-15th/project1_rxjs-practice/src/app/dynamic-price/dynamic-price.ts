import { Component, OnDestroy, signal } from '@angular/core';
import { Subscription, filter, interval, scan, share } from 'rxjs';

@Component({
  selector: 'app-dynamic-price',
  imports: [],
  templateUrl: './dynamic-price.html',
  styleUrl: './dynamic-price.css'
})
export class DynamicPrice implements OnDestroy {

  currentPrice = signal<number | null>(null);

  allPrices = signal<number[]>([]);

  highPrices = signal<number[]>([]);

  allSubscription?: Subscription;

  highSubscription?: Subscription;

  startObservable() {

    this.stopObservable();

    this.allPrices.set([]);

    this.highPrices.set([]);

    // the price starts at 1000 and moves up or down by up to 50 every second.
    // share() lets both subscriptions below use the same stream of prices.
    const price$ = interval(1000).pipe(

      scan(price => price + Math.round((Math.random() - 0.5) * 100), 1000),

      share()

    );

    // 1. every price
    this.allSubscription = price$.subscribe(price => {

      console.log('Price:', price);

      this.currentPrice.set(price);

      this.allPrices.update(prices => [...prices, price]);

    });

    // 2. only the prices above 1000, taken from the same shared stream
    this.highSubscription = price$.pipe(

      filter(price => price > 1000)

    ).subscribe(price => {

      console.log('High price:', price);

      this.highPrices.update(prices => [...prices, price]);

    });

  }

  stopObservable() {

    this.allSubscription?.unsubscribe();

    this.highSubscription?.unsubscribe();

  }

  ngOnDestroy() {

    this.stopObservable();

  }

}
