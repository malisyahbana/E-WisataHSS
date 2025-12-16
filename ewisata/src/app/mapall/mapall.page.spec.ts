import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MapallPage } from './mapall.page';

describe('MapallPage', () => {
  let component: MapallPage;
  let fixture: ComponentFixture<MapallPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MapallPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MapallPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
