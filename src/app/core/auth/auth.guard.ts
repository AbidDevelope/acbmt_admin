import { inject, Injectable } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { LoginService } from '../../services/login/login.service';


export const authGuard: CanActivateFn = (route, state) => {
  const loginService = inject(LoginService);
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);
  const toastr = inject(ToastrService);

  if (isPlatformBrowser(platformId)) {

    if(loginService.isLoggedIn())
      {
        return true;
      }else{
        router.navigate(['admin/login']);
        toastr.error('You are not authenticated', 'Please login');
        return false;
      }   
  } else {
    return false;
  }
};
