import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Card Component
 *
 * A data-display component that groups related information in a contained, structured format.
 *
 * @example
 * ```html
 * <lib-card>
 *   <h3>Card Title</h3>
 *   <p>Card content goes here</p>
 * </lib-card>
 * ```
 */
@Component({
  selector: 'lib-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.css'],
})
export class CardComponent {
  /**
   * Test ID for automated testing
   */
  @Input() testId = 'card';
}
