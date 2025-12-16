import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SwisataPage } from './swisata.page';

describe('SwisataPage', () => {
  let component: SwisataPage;
  let fixture: ComponentFixture<SwisataPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SwisataPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SwisataPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
