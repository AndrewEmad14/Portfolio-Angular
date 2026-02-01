import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PortfolioBio } from './portfolio-bio';

describe('PortfolioBio', () => {
  let component: PortfolioBio;
  let fixture: ComponentFixture<PortfolioBio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PortfolioBio]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PortfolioBio);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
