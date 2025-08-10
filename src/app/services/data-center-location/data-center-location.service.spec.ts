import { TestBed } from '@angular/core/testing';

import { DataCenterLocationService } from './data-center-location.service';

describe('DataCenterLocationService', () => {
  let service: DataCenterLocationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DataCenterLocationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
