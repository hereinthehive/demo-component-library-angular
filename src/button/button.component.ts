import {
  Component,
  Input,
  Output,
  EventEmitter,
} from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Button variant types
 */
export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';

/**
 * Button size types
 */
export type ButtonSize = 'small' | 'medium' | 'large';

/**
 * Button type types
 */
export type ButtonType = 'button' | 'submit' | 'reset';

/**
 * Primary interactive element for user actions.
 *
 * Handles clicks, loading states, and various visual styles.
 * Ensures accessibility with proper ARIA attributes and focus management.
 *
 * @example
 * ```html
 * <lib-button variant="primary" size="medium" (clicked)="handleClick()">
 *   Click me
 * </lib-button>
 * ```
 */
@Component({
  selector: 'lib-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.css'],
})
export class ButtonComponent {
  /**
   * Visual style variant of the button
   */
  @Input() variant: ButtonVariant = 'primary';

  /**
   * Size of the button
   */
  @Input() size: ButtonSize = 'medium';

  /**
   * Whether the button is disabled
   */
  @Input() disabled = false;

  /**
   * Whether the button is in a loading state
   * Shows a loading indicator and disables interaction
   */
  @Input() loading = false;

  /**
   * HTML button type
   */
  @Input() type: ButtonType = 'button';

  /**
   * Accessible label for the button (use when content is not descriptive)
   */
  @Input() ariaLabel?: string;

  /**
   * Click event emitter
   */
  @Output() clicked = new EventEmitter<MouseEvent>();

  /**
   * Mouse enter event emitter
   */
  @Output() mouseEntered = new EventEmitter<MouseEvent>();

  /**
   * Mouse leave event emitter
   */
  @Output() mouseLeft = new EventEmitter<MouseEvent>();

  /**
   * Whether the button is effectively disabled (disabled or loading)
   */
  get isDisabled(): boolean {
    return this.disabled || this.loading;
  }

  /**
   * Get size-specific styles using CSS custom properties
   */
  get sizeStyles(): Record<string, string> {
    const sizeMap: Record<ButtonSize, Record<string, string>> = {
      small: {
        padding: 'var(--button-size-small-padding-y) var(--button-size-small-padding-x)',
        fontSize: 'var(--button-size-small-font-size)',
        minHeight: 'var(--button-size-small-min-height)',
      },
      medium: {
        padding: 'var(--button-size-medium-padding-y) var(--button-size-medium-padding-x)',
        fontSize: 'var(--button-size-medium-font-size)',
        minHeight: 'var(--button-size-medium-min-height)',
      },
      large: {
        padding: 'var(--button-size-large-padding-y) var(--button-size-large-padding-x)',
        fontSize: 'var(--button-size-large-font-size)',
        minHeight: 'var(--button-size-large-min-height)',
      },
    };
    return sizeMap[this.size];
  }

  /**
   * Get variant-specific styles using CSS custom properties
   */
  get variantStyles(): Record<string, string> {
    const disabled = this.isDisabled;

    const variantMap: Record<ButtonVariant, Record<string, string>> = {
      primary: {
        backgroundColor: disabled
          ? 'var(--button-primary-background-disabled)'
          : 'var(--button-primary-background-default)',
        color: disabled
          ? 'var(--button-primary-foreground-disabled)'
          : 'var(--button-primary-foreground-default)',
        borderWidth: 'var(--button-border-width-default)',
      },
      secondary: {
        backgroundColor: disabled
          ? 'var(--button-secondary-background-disabled)'
          : 'var(--button-secondary-background-default)',
        color: disabled
          ? 'var(--button-secondary-foreground-disabled)'
          : 'var(--button-secondary-foreground-default)',
        borderWidth: 'var(--button-border-width-default)',
      },
      danger: {
        backgroundColor: disabled
          ? 'var(--button-danger-background-disabled)'
          : 'var(--button-danger-background-default)',
        color: disabled
          ? 'var(--button-danger-foreground-disabled)'
          : 'var(--button-danger-foreground-default)',
        borderWidth: 'var(--button-border-width-default)',
      },
      ghost: {
        backgroundColor: disabled
          ? 'var(--button-ghost-background-disabled)'
          : 'var(--button-ghost-background-default)',
        color: disabled
          ? 'var(--button-ghost-foreground-disabled)'
          : 'var(--button-ghost-foreground-default)',
        borderWidth: 'var(--button-border-width-ghost)',
        borderStyle: 'solid',
        borderColor: disabled
          ? 'var(--button-ghost-border-disabled)'
          : 'var(--button-ghost-border-default)',
      },
    };
    return variantMap[this.variant];
  }

  /**
   * Combined styles for the button element
   */
  get buttonStyles(): Record<string, string> {
    return {
      ...this.sizeStyles,
      ...this.variantStyles,
      cursor: this.isDisabled ? 'not-allowed' : 'pointer',
      borderRadius: 'var(--button-border-radius-default)',
    };
  }

  /**
   * Handle button click
   */
  onClick(event: MouseEvent): void {
    if (!this.isDisabled) {
      this.clicked.emit(event);
    }
  }

  /**
   * Handle keyboard events for accessibility
   */
  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter' || event.key === ' ') {
      if (this.isDisabled) {
        event.preventDefault();
        return;
      }

      if (this.type === 'submit' || this.type === 'reset') {
        event.preventDefault();
        (event.target as HTMLButtonElement).click();
        return;
      }

      if (event.key === ' ') {
        event.preventDefault();
      }

      this.clicked.emit(event as unknown as MouseEvent);
    }
  }

  /**
   * Handle mouse enter
   */
  onMouseEnter(event: MouseEvent): void {
    this.mouseEntered.emit(event);
  }

  /**
   * Handle mouse leave
   */
  onMouseLeave(event: MouseEvent): void {
    this.mouseLeft.emit(event);
  }
}
