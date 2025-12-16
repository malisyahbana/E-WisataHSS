import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SpengipanPage } from './spengipan.page';

describe('SpengipanPage', () => {
  let component: SpengipanPage;
  let fixture: ComponentFixture<SpengipanPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SpengipanPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SpengipanPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
