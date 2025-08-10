import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataCenterLocationComponent } from './data-center-location.component';

describe('DataCenterLocationComponent', () => {
  let component: DataCenterLocationComponent;
  let fixture: ComponentFixture<DataCenterLocationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataCenterLocationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataCenterLocationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
