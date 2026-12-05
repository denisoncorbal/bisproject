import { HttpClient } from '@angular/common/http';
import { computed, Injectable, signal } from '@angular/core';
import { catchError, Observable, of, tap } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { User } from '../../interfaces/user/user.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private http: HttpClient) {}

  private readonly _user = signal<User | null>(null);

  readonly user = this._user.asReadonly();

  readonly isAuthenticated = computed(() => this._user() !== null);

  setUser(user: User): void {
    this._user.set(user);
  }

  clearUser(): void {
    this._user.set(null);
  }

  hasRole(role: string): boolean {
    return this._user()?.roles.includes(role) ?? false;
  }

  getUser(): Observable<User | null> {
    return this.http
      .get<User>(
        `${environment.backendBaseUrl}${environment.backendVersion}${environment.backendAuthMePath}`,
        {
          credentials: 'include',
        },
      )
      .pipe(
        tap((user) => {
          this.setUser(user);
        }),
        catchError((error) => of(null)),
      );
  }
}
