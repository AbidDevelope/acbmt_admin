import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseService } from '../base.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ServerTypeService extends BaseService {

  constructor(http: HttpClient) {
    super(http);
   }

   getServerType(): Observable<any>{
    return this.get('ServerType');
   }

   postServerType(serverType: any): Observable<any>{
    return this.post('ServerType', serverType);
   }

   viewServerTypeById(id: number): Observable<any>{
    return this.get(`ServerType/${id}`);
   }

   deleteServerType(id: number): Observable<any>{
    return this.delete(`ServerType/${id}`);
   }

   updateServerType(id: number, value: any): Observable<any>{
    return this.put(`ServerType/${id}`, value);
   }
}
