import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Item } from './item/item';
import { Counter } from './counter/counter';
import { StudentTable } from './student-table/student-table';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Item, Counter, StudentTable],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('demo-2');
}
