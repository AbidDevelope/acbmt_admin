import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CloudDedicatedMachineComponent } from './cloud-dedicated-machine.component';

describe('CloudDedicatedMachineComponent', () => {
  let component: CloudDedicatedMachineComponent;
  let fixture: ComponentFixture<CloudDedicatedMachineComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CloudDedicatedMachineComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CloudDedicatedMachineComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
