import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MapwisataPage } from './mapwisata.page';

describe('MapwisataPage', () => {
  let component: MapwisataPage;
  let fixture: ComponentFixture<MapwisataPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MapwisataPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MapwisataPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
