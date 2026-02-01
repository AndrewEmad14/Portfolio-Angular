import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-portfolio-bio',
  imports: [],
  templateUrl: './portfolio-bio.html',
  styleUrl: './portfolio-bio.css',
})
export class PortfolioBio {
  protected readonly aboutParagraph = signal(`Software Engineer with a strong iOS background, now expanding into web
          development. 
          Experienced in building scalable applications with clean
          architectures, modern APIs, and a focus on performance and user
          experience.`)
  
}
