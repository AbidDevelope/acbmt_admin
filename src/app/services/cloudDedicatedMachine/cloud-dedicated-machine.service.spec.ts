import { TestBed } from '@angular/core/testing';

import { CloudDedicatedMachineService } from './cloud-dedicated-machine.service';

describe('CloudDedicatedMachineService', () => {
  let service: CloudDedicatedMachineService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CloudDedicatedMachineService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
