import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-support-cta',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './support-cta.component.html',
  styleUrls: ['./support-cta.component.scss']
})
export class SupportCtaComponent {
  @Output() openWaitlist = new EventEmitter<void>();

  open() {
    this.openWaitlist.emit();
  }
}