import { Injectable } from '@angular/core';
import { BaseService } from '../base.service';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root'
})
export class LoginService extends BaseService {

  constructor(http: HttpClient, private router:Router, private toastr:ToastrService) {
    super(http);
   }

   login(data:any): Observable<any>{
    return this.post('Authentication/login', data).pipe(
      tap((result:any) => {
        if(result && result.model) {
          localStorage.setItem('userToken', result.model.token);
        }
      })
    );
   }

   isLoggedIn(){
    return localStorage.getItem('userToken') !== null;
   }

   logout(){
    localStorage.removeItem('userToken');
    this.router.navigate(['/admin/login']);
    this.toastr.success('You Have Successfully logout');
   }
}
