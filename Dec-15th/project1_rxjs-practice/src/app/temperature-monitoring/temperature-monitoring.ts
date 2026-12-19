import { Component, OnDestroy, signal } from '@angular/core';
import { Subscription, interval, map } from 'rxjs';

@Component({
  selector: 'app-temperature-monitoring',
  imports: [],
  templateUrl: './temperature-monitoring.html',
  styleUrl: './temperature-monitoring.css'
})
export class TemperatureMonitoring implements OnDestroy {

  temperature = signal<number | null>(null);

  alert = signal(false);

  subscription?: Subscription;

  startObservable() {

    this.stopObservable();

    console.log('Monitoring started');

    // a new sensor reading every 2 seconds, between 20 and 35 degrees
    this.subscription = interval(2000).pipe(

      map(() => Number((20 + Math.random() * 15).toFixed(1)))

    ).subscribe({

      next: reading => {

        console.log('Temperature reading (°C):', reading);

        this.temperature.set(reading);

        this.alert.set(reading > 30);

      },

      error: err => console.log('Error:', err),

      complete: () => console.log('Completed')

    });

  }

  stopObservable() {

    // without unsubscribe() the interval would keep running forever
    this.subscription?.unsubscribe();

    console.log('Monitoring stopped');

  }

  ngOnDestroy() {

    this.stopObservable();

  }

}
