import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { LwisataPage } from './lwisata.page';

describe('LwisataPage', () => {
  let component: LwisataPage;
  let fixture: ComponentFixture<LwisataPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ LwisataPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LwisataPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
