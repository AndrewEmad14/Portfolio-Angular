import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PortfolioFooter } from './portfolio-footer';

describe('PortfolioFooter', () => {
  let component: PortfolioFooter;
  let fixture: ComponentFixture<PortfolioFooter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PortfolioFooter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PortfolioFooter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
