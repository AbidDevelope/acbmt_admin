import { Injectable } from '@angular/core';
import { BaseService } from '../base.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StateService extends BaseService {

  constructor(http: HttpClient) {
    super(http);
   }

   getCountry(): Observable<any>{
    return this.get('Country');
   }

   getState(): Observable<any>{
     return this.get('State');
   }

   postState(state: any): Observable<any>{
     return this.post('State', state);
   }

   deleteState(id: number): Observable<any>{
    return this.delete(`State/${id}`);
   }
}
