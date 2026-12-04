import { Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  imports: [MatIconModule],
  selector: 'app-authentication-info',
  styleUrl: './authentication-info.scss',
  templateUrl: './authentication-info.html',
})
export class AuthenticationInfo {
  fontIcon = input.required<string>();
  message = input.required<string>();
}
