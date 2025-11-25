// src/app/app.ts  (or src/app/app.component.ts)
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroHeaderComponent } from './hero-header/hero-header.component';
import { WaitlistModalComponent } from './waitlist-modal/waitlist-modal.component';
import { ProblemsSectionComponent } from './problems-section/problems-section.component';
import { PromiseSectionComponent } from './promise-section/promise-section.component';
import { SupportCtaComponent } from './support-cta/support-cta.component';
import { FooterComponent } from './footer/footer.component';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HeroHeaderComponent,FooterComponent, SupportCtaComponent,WaitlistModalComponent,PromiseSectionComponent,ProblemsSectionComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class AppComponent {
  isModalOpen = false;

  openModal() { this.isModalOpen = true; }
  closeModal() { this.isModalOpen = false; }
}