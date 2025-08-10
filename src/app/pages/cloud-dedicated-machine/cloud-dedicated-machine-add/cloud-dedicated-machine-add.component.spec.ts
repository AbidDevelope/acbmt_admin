import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CloudDedicatedMachineAddComponent } from './cloud-dedicated-machine-add.component';

describe('CloudDedicatedMachineAddComponent', () => {
  let component: CloudDedicatedMachineAddComponent;
  let fixture: ComponentFixture<CloudDedicatedMachineAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CloudDedicatedMachineAddComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CloudDedicatedMachineAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
