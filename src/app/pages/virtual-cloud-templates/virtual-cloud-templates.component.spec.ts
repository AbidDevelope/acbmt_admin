import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VirtualCloudTemplatesComponent } from './virtual-cloud-templates.component';

describe('VirtualCloudTemplatesComponent', () => {
  let component: VirtualCloudTemplatesComponent;
  let fixture: ComponentFixture<VirtualCloudTemplatesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VirtualCloudTemplatesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VirtualCloudTemplatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
