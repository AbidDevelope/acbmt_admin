import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseService } from '../base.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class VirtualCloudTemplatesService extends BaseService {

  constructor(http: HttpClient) {
    super(http);
   }

   virtualCloudTemplatesGet(): Observable<any>{
    return this.get('VirtualCloudTemplates');
   }

   virtualCloudTemplatesPost(templateData: any): Observable<any>{
      return this.post('VirtualCloudTemplates', templateData);
   }

   viewVirtualCloudTemplatesById(id: number): Observable<any>{
    return this.get(`VirtualCloudTemplates/${id}`);
   }

   deleteVirtualCloudTemplatesById(id: number): Observable<any>{
         return this.delete(`VirtualCloudTemplates/${id}`);
   }
}
