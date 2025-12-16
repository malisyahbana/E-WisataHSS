import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { PengipanPage } from './pengipan.page';

describe('PengipanPage', () => {
  let component: PengipanPage;
  let fixture: ComponentFixture<PengipanPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PengipanPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PengipanPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
