import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-problems-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './problems-section.component.html',
  styleUrls: ['./problems-section.component.scss']
})
export class ProblemsSectionComponent {
  // decorative image (uploaded file in conversation)
  decorative = '/mnt/data/5939FE67-E948-439E-8455-9F2DC9C7FA13.png';

  left = {
    emoji: '😔',
    title: 'Forced Unfair Prices',
    body:
      "Factories and mandis force us to sell at unfair prices. Last season, we even had to dump our mangoes roadside because of poor rates"
  };

  right = {
    emoji: '⚠️',
    title: 'Poor Quality at High Prices',
    body:
      "You get mangoes with carbide ripening, heavily exposed to pollution and sunlight. Still, you pay ₹150/kg or more"
  };
}