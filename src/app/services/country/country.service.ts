import { Injectable } from '@angular/core';
import { BaseService } from '../base.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CountryService extends BaseService {

  constructor(http: HttpClient) {
    super(http);
  }

   getCountry(): Observable<any> {
    return this.get('Country');
   }

   postCountry(Country:any): Observable<any>{
    return this.post('Country', Country);
   }

   deleteCountry(id: number): Observable<any>{
    return this.get(`Country/${id}`);
   }
}
