import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BaseService } from '../base.service';
import { Observable } from 'rxjs';

interface Country {
  id: number;
  name: string;
}

interface State {
  id: number;
  name: string;
  countryId: number;
  createdDate?: string;
  updatedDate?: string;
  createdBy?: number;
  updatedBy?: number;
  isActive?: boolean;
  isDeleted?: boolean;
  deletedDate?: string | null;
  deletedBy?: number | null;
}

interface DataCenterLocation {
  countryId: number;
  stateId: number;
  city: string;
}

@Injectable({
  providedIn: 'root'
})
export class DataCenterLocationService extends BaseService {

  constructor(http: HttpClient) {
    super(http);
  }

  getCountry(): Observable<{ model: Country[] }> {
    return this.get('country');
  }

  getState(countryId: number): Observable<State[]> {
    return this.get(`State/ByCountry?countryId=${countryId}`);
  }

  addDataCenterLocation(data: DataCenterLocation): Observable<any> {
    return this.post('DataCenterLocation', data);
  }

  getDataCenterLocation(): Observable<any> {
    return this.get('DataCenterLocation');
  }

  deleteDataCenterLocation(id: number): Observable<any>{
    return this.delete(`DataCenterLocation/${id}`);
  }

  getDataCenterLoactionById(id: number): Observable<any>
  {
    return this.get(`DataCenterLocation/${id}`);
  }

  update(value: any): Observable<any>{
    return this.put(`DataCenterLocation/`, value);
  }
}
