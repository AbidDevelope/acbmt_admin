import { TestBed } from '@angular/core/testing';

import { VirtualCloudTemplatesService } from './virtual-cloud-templates.service';

describe('VirtualCloudTemplatesService', () => {
  let service: VirtualCloudTemplatesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(VirtualCloudTemplatesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
