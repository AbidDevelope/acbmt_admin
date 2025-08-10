import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddDataCenterLocationComponent } from './add-data-center-location.component';

describe('AddDataCenterLocationComponent', () => {
  let component: AddDataCenterLocationComponent;
  let fixture: ComponentFixture<AddDataCenterLocationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddDataCenterLocationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddDataCenterLocationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
