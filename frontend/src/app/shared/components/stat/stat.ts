import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-stat',
  styleUrl: './stat.scss',
  templateUrl: './stat.html',
})
export class Stat {
  value = input.required<string>();
  caption = input.required<string>();
}
