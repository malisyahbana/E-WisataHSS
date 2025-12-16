import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MaprmPage } from './maprm.page';

describe('MaprmPage', () => {
  let component: MaprmPage;
  let fixture: ComponentFixture<MaprmPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MaprmPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MaprmPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
