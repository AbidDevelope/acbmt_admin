import { Injectable } from '@angular/core';
import { BaseService } from '../base.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OperatingSystemService extends BaseService {

  constructor(http: HttpClient) {
    super(http);
   }
   
   getOperatingSystemType(): Observable<any> {
    return this.get('OperatingSystemType');
   }

   getOperatingSystem(): Observable<any> {
    return this.get('OperatingSystem');
   }

   getOperatingSystemById(id: number): Observable<any> {
    return this.get(`OperatingSystem/${id}`);
   }

   postOperatingSystem(operatingSystem: any): Observable<any> {
    return this.post('OperatingSystem', operatingSystem);
   }

   updateOperatingSytem(id: number, operatingSystem: any): Observable<any>{
    return this.put(`OperatingSystem/${id}`, operatingSystem);
   }

   deleteOperatingSystem(id: number): Observable<any> {
    return this.delete(`OperatingSystem/${id}`);
   }
}
