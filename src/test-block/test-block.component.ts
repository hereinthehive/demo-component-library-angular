import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * TestBlock state types
 */
export type TestBlockState = 'default' | 'inactive';

/**
 * TestBlock Component
 *
 * A colored rectangle component with default (blue) and inactive (grey) states.
 * Matches Figma design: Component Library / Test Block
 *
 * Figma Design:
 * - Default state: #3e66d5 (blue)
 * - Inactive state: #c8c3c3 (grey)
 * - Dimensions: 263x263px
 *
 * @example
 * ```html
 * <lib-test-block state="default"></lib-test-block>
 * <lib-test-block state="inactive"></lib-test-block>
 * ```
 */
@Component({
  selector: 'lib-test-block',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './test-block.component.html',
  styleUrls: ['./test-block.component.css'],
})
export class TestBlockComponent {
  /**
   * Visual state of the test block
   * @default 'default'
   */
  @Input() state: TestBlockState = 'default';

  /**
   * Test ID for automated testing
   */
  @Input() testId = 'testBlock';

  /**
   * CSS classes for the component
   */
  get cssClasses(): string {
    const classes = ['test-block'];
    if (this.state === 'inactive') {
      classes.push('inactive');
    }
    return classes.join(' ');
  }
}
