import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-promise-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './promise-section.component.html',
  styleUrls: ['./promise-section.component.scss']
})
export class PromiseSectionComponent implements AfterViewInit {
  // decorative art (uploaded file). Replace with /assets/... when you move image to assets.
  decorative = '/mnt/data/A_2D_digital_illustration_displays_a_four-point_co.png';

  cards = [
    {
      id: 'quality',
      title: 'Premium Quality',
      text: 'No carbide ripening. Naturally ripened mangoes at peak flavour.',
      img: '/assets/Premium.png',
      alt: 'Premium Quality'
    },
    {
      id: 'delivery',
      title: 'Direct Delivery',
      text: 'Farmers deliver fresh mangoes straight to your doorstep.',
      img: '/assets/Delivery.png',
      alt: 'Direct Delivery'
    },
    {
      id: 'pricing',
      title: 'Fair Pricing',
      text: 'Fair prices for farmers and affordable for you.',
      img: '/assets/fairprice.png',
      alt: 'Fair Pricing'
    },
    {
      id: 'support',
      title: 'Support Us',
      text: 'Each purchase helps farmers sustain better practices.',
      img: '/assets/support.png',
      alt: 'Support Us'
    }
  ];

  @ViewChild('inner', { static: true }) inner!: ElementRef<HTMLElement>;

  ngAfterViewInit(): void {
    setTimeout(() => {
      try {
        this.inner.nativeElement.classList.add('appear');
      } catch (e) {
        // noop
      }
    }, 80);
  }
}