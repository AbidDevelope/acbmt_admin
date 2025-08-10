import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VirtualCloudTemplatesAddComponent } from './virtual-cloud-templates-add.component';

describe('VirtualCloudTemplatesAddComponent', () => {
  let component: VirtualCloudTemplatesAddComponent;
  let fixture: ComponentFixture<VirtualCloudTemplatesAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VirtualCloudTemplatesAddComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VirtualCloudTemplatesAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
