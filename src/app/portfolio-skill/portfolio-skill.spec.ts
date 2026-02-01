import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PortfolioSkill } from './portfolio-skill';

describe('PortfolioSkill', () => {
  let component: PortfolioSkill;
  let fixture: ComponentFixture<PortfolioSkill>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PortfolioSkill]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PortfolioSkill);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
