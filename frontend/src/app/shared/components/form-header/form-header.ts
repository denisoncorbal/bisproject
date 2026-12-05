import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-form-header',
  styleUrl: './form-header.scss',
  templateUrl: './form-header.html',
})
export class FormHeader {
  title = input.required<string>();
  subtitle = input.required<string>();
}
