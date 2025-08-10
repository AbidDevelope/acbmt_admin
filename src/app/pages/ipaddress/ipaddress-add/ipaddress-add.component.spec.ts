import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IpaddressAddComponent } from './ipaddress-add.component';

describe('IpaddressAddComponent', () => {
  let component: IpaddressAddComponent;
  let fixture: ComponentFixture<IpaddressAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IpaddressAddComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IpaddressAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
