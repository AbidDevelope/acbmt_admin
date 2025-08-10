import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseService } from '../base.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CloudDedicatedMachineService extends BaseService {

  constructor(http: HttpClient) {
    super(http);
   }

   cloudDedicatedMachineGet(): Observable<any>{
    return this.get('CloudDedicatedMachine');
   }

   cloudDedicatedMachinePost(cdMachineData: any): Observable<any>{
      return this.post('CloudDedicatedMachine', cdMachineData);
   }

   viewCloudDedicatedMachineById(id: number): Observable<any>{
    return this.get(`CloudDedicatedMachine/${id}`);
   }

   deleteCloudDedicatedMachineById(id: number): Observable<any>{
         return this.delete(`CloudDedicatedMachine/${id}`);
   }
}
