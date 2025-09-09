

import { ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot } from '@angular/router';
import { LoginService } from './login.service';
import { inject } from '@angular/core';


export const adminGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
) => {
  if (inject(LoginService).isLoggedIn() && inject(LoginService).getUserRole()=='ADMIN') {
    return true;
  } else {
    inject(Router).navigate(['login']);
    return false;
  }


};












