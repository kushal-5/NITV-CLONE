import { Component, HostListener } from '@angular/core';
import { Home } from './pages/home/home';
import { NgIf } from '@angular/common';  // <-- Add this

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Home, NgIf],  // <-- Add NgIf here
  template: `
    <app-home></app-home>

    <button
      class="scroll-to-top"
      *ngIf="showScrollTop"
      (click)="scrollToTop()"
      aria-label="Scroll to top">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="18 15 12 9 6 15"></polyline>
      </svg>
    </button>
  `,
  styleUrls: ['./app.css']
})
export class App {
  showScrollTop = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.showScrollTop = window.pageYOffset > 300;
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}