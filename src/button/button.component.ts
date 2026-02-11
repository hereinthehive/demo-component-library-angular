import {
  Component,
  Input,
  Output,
  EventEmitter,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  colors,
  spacing,
  fontSizes,
  fontWeights,
  borderRadius,
  transitions,
} from '../shared/styles';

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
   * Get size-specific styles using shared design tokens
   */
  get sizeStyles(): Record<string, string> {
    const sizeMap: Record<ButtonSize, Record<string, string>> = {
      small: {
        padding: `${spacing.sm} ${spacing.md}`,
        fontSize: fontSizes.sm,
        minHeight: '32px',
      },
      medium: {
        padding: `${spacing.md} ${spacing.lg}`,
        fontSize: fontSizes.base,
        minHeight: '40px',
      },
      large: {
        padding: `${spacing.lg} ${spacing.xl}`,
        fontSize: fontSizes.lg,
        minHeight: '48px',
      },
    };
    return sizeMap[this.size];
  }

  /**
   * Get variant-specific styles using shared design tokens
   */
  get variantStyles(): Record<string, string> {
    const disabled = this.isDisabled;

    const variantMap: Record<ButtonVariant, Record<string, string>> = {
      primary: {
        backgroundColor: disabled ? colors.bgDisabled : colors.primary,
        color: disabled ? colors.textDisabled : '#ffffff',
        borderWidth: '0',
      },
      secondary: {
        backgroundColor: disabled ? colors.bgDisabled : colors.bgWhite,
        color: disabled ? colors.textDisabled : colors.textPrimary,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: disabled ? colors.bgDisabled : colors.border,
      },
      danger: {
        backgroundColor: disabled ? colors.bgDisabled : colors.danger,
        color: disabled ? colors.textDisabled : '#ffffff',
        borderWidth: '0',
      },
      ghost: {
        backgroundColor: disabled ? colors.bgDisabled : 'transparent',
        color: disabled ? colors.textDisabled : colors.primary,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: disabled ? colors.bgDisabled : 'transparent',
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
      borderRadius: borderRadius.default,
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
