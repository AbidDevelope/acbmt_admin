import { Injectable } from '@angular/core';
import { BaseService } from '../base.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class IpPoolService extends BaseService {

  constructor(http: HttpClient) {
    super(http);
   }

   getIpPool(): Observable<any>{
    return this.get('IPPool');
   }

   postIpPool(ipPool: string): Observable<any>{
    return this.post('IPPool', ipPool);
   }

   viewIpPoolById(id: number): Observable<any>{
    return this.get(`IPPool/${id}`);
   }

   updateIpPool(updateValue: string): Observable<any>{
    return this.put('IPPool', updateValue);
   }

   deleteIpPool(id: number): Observable<any>{
    return this.delete(`IPPool/${id}`);
   }
}
