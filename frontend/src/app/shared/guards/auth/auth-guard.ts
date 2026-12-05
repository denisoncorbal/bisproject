import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { map } from 'rxjs';
import { AuthService } from '../../services/auth/auth-service';

export const authGuard: CanActivateFn = (route, state) => {
  const validRoles: string[] = route.data['roles'];
  const authService = inject(AuthService);
  const router = inject(Router);

  console.log('Iniciou guard');

  if (authService.user()) {
    console.log('User existe');
    console.log('User roles: ' + authService.user()?.roles);
    if (validRoles && validRoles.some((role) => authService.hasRole(role))) {
      console.log('User tem as roles e permissions necessárias');
      return true;
    }
    console.log('User não tem as roles e permissions necessárias');
    return router.createUrlTree(['/forbidden']);
  }

  console.log('Tentar fetch do user');

  return authService.getUser().pipe(
    map((user) => {
      if (user != null) {
        console.log('Fetch de user retornou user');
        console.log('User roles: ' + authService.user()?.roles);
        if (validRoles && validRoles.some((role) => authService.hasRole(role))) {
          console.log('User após fetch tem as roles e permissions necessárias');
          return true;
        }
        console.log('User após fetch não tem as roles e permissions necessárias');
        return router.createUrlTree(['/forbidden']);
      }
      console.log('Fetch de user falhou');
      return router.createUrlTree(['/login']);
    }),
  );
};
