import { Injectable, Signal, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Counter {
  private _counter = signal(0) //stiamo utilizzando implicitamente WritableSignal<number>
  public counter : Signal<number> = this._counter;

  increment(){
    this._counter.update(v => v + 1)
  }
}
