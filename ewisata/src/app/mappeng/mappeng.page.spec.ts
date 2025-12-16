import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { MappengPage } from './mappeng.page';

describe('MappengPage', () => {
  let component: MappengPage;
  let fixture: ComponentFixture<MappengPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MappengPage ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MappengPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
