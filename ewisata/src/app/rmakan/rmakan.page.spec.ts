import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RmakanPage } from './rmakan.page';

describe('RmakanPage', () => {
  let component: RmakanPage;
  let fixture: ComponentFixture<RmakanPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RmakanPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RmakanPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
