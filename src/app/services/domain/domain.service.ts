import { Injectable } from '@angular/core';
import { BaseService } from '../base.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class DomainService extends BaseService {

  constructor(http: HttpClient) {
    super(http);
   }

   getDomain(): Observable<any> {
    return this.get('Domain');
   }
}
