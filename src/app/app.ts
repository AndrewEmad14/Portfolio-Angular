import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgbAlertModule } from '@ng-bootstrap/ng-bootstrap';
import { PortfolioBio } from './portfolio-bio/portfolio-bio';
import { PortfolioHero } from './portfolio-hero/portfolio-hero';
import { PortfolioSkill } from './portfolio-skill/portfolio-skill';
import { PortfolioFooter } from './portfolio-footer/portfolio-footer';
import { PortfolioProjects } from './portfolio-projects/portfolio-projects';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, 
    NgbAlertModule,
    CommonModule,
    PortfolioBio,
    PortfolioHero,
    PortfolioSkill,
    PortfolioProjects,
    PortfolioFooter],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
}
