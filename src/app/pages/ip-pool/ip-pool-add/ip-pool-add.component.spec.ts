import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IpPoolAddComponent } from './ip-pool-add.component';

describe('IpPoolAddComponent', () => {
  let component: IpPoolAddComponent;
  let fixture: ComponentFixture<IpPoolAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IpPoolAddComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IpPoolAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
