import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseService } from '../base.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class IPAddressService extends BaseService{

  constructor(Http:HttpClient) { 
    super(Http);
  }
  
  ipAddressGet(): Observable<any>{
    return this.get('IPAddress');
   }

   ipAddressPost(IPAddressData: any): Observable<any>{
      return this.post('IPAddress', IPAddressData);
   }

   viewIPAddressById(id: number): Observable<any>{
    return this.get(`IPAddress/${id}`);
   }

   deleteIPAddressById(id: number): Observable<any>{
         return this.delete(`IPAddress/${id}`);
   }
}