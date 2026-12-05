import { Component, inject } from '@angular/core';
import { AuthService } from '../../../../shared/services/auth/auth-service';

@Component({
  imports: [],
  selector: 'app-dashboard',
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  readonly authService = inject(AuthService);
}
