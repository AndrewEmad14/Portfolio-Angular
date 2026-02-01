import { CommonModule, ViewportScroller } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faCoffee } from '@fortawesome/free-solid-svg-icons';
@Component({
  selector: 'app-portfolio-hero',
  imports: [FontAwesomeModule,CommonModule],
  templateUrl: './portfolio-hero.html',
  styleUrl: './portfolio-hero.css',
})
export class PortfolioHero {
  protected readonly username = signal('Andrew Emad');
  protected readonly title = signal('Fullstack web developer');
  protected readonly imageSrc = signal('assets/pfp.jpg');
  
  // protected readonly fontaIcon = signal(faCoffee);
}
