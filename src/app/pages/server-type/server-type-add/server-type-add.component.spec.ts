import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServerTypeAddComponent } from './server-type-add.component';

describe('ServerTypeAddComponent', () => {
  let component: ServerTypeAddComponent;
  let fixture: ComponentFixture<ServerTypeAddComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServerTypeAddComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServerTypeAddComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
