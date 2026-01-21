import { Component } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {
  count = 0;

  isDisabled = true;

  inc() {

    this.count++;
    if (this.count > 10) {
      this.isDisabled = false;
    }
  }
  dec() {

    this.count--;
    if (this.count < 10) {
      this.isDisabled = true;
    }
  }
}
