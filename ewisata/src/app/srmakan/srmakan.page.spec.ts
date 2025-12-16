import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SRmakanPage } from './srmakan.page';

describe('SRmakanPage', () => {
  let component: SRmakanPage;
  let fixture: ComponentFixture<SRmakanPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SRmakanPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SRmakanPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
