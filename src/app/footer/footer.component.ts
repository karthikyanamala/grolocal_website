import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  // decorative / logo image (uploaded asset in your workspace)
  // developer note: using the local uploaded path from the conversation history
  // the app will convert this path to a URL when you build/deploy; for dev you can copy the file to src/assets and update the path if needed
  logoUrl = '/mnt/data/A_2D_digital_illustration_displays_a_four-point_co.png';

  nav = [
    { label: 'About', href: '#about' },
    { label: 'How it works', href: '#how' },
    { label: 'Contact', href: '#contact' },
    { label: 'Privacy', href: '/privacy' }
  ];

  socials = [
    { label: 'Instagram', href: 'https://instagram.com', svg: this.instagramSvg() },
    { label: 'WhatsApp', href: 'https://wa.me', svg: this.whatsappSvg() },
    { label: 'YouTube', href: 'https://youtube.com', svg: this.youtubeSvg() },
  ];

  // small inline SVGs so we don't need external icons
  private instagramSvg() {
    return `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"
           xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#fff" opacity="0.02"/>
        <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z" stroke="#1c3a21" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="12" cy="12" r="3.2" stroke="#1c3a21" stroke-width="1.2"/>
        <circle cx="17.5" cy="6.5" r="0.6" fill="#1c3a21"/>
      </svg>`;
  }

  private whatsappSvg() {
    return `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"
           xmlns="http://www.w3.org/2000/svg">
        <path d="M21 12a9 9 0 1 0-9 9" stroke="#1c3a21" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M21 12a9 9 0 0 0-16-6l-1 4 4-1a7 7 0 0 1 13 3z" fill="#fff" opacity="0.02"/>
        <path d="M16.2 11.4c-.2-.1-1.2-.6-1.4-.6-.2 0-.4 0-.6.1-.2.1-.5.6-.6.7-.1.2-.2.3-.4.2-.2 0-.6-.1-1.1-.6-.4-.4-.8-.9-.8-1.4 0-.5.3-1 .6-1.3.3-.3.7-.3 1-.3.4 0 .8 0 1.3.1.5.1 1 .3 1.4.6.4.3.8.8.9 1.3.1.5 0 .9-.2 1.2-.2.3-.5.5-.9.6z" fill="#1c3a21"/>
      </svg>`;
  }

  private youtubeSvg() {
    return `
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"
           xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="6" width="20" height="12" rx="4" stroke="#1c3a21" stroke-width="1.2" fill="#fff" opacity="0.02"/>
        <path d="M10 9.5v5l4-2.5-4-2.5z" fill="#1c3a21"/>
      </svg>`;
  }
}