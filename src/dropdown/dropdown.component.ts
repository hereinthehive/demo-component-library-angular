import {
  Component,
  Input,
  Output,
  EventEmitter,
  forwardRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ControlValueAccessor,
  FormsModule,
  NG_VALUE_ACCESSOR,
} from '@angular/forms';
import {
  colors,
  spacing,
  fontSizes,
  fontWeights,
  borderRadius,
  transitions,
  lineHeights,
  shadows,
  formFieldStyles,
} from '../shared/styles';

/**
 * Dropdown size types
 */
export type DropdownSize = 'small' | 'medium' | 'large';

/**
 * Option item for the dropdown
 */
export interface DropdownOption {
  value: string;
  label: string;
  disabled?: boolean;
}

/**
 * Dropdown Component (styled HTML select)
 *
 * A form select component with label, error state, and accessibility support.
 * Uses CSS-in-JS with shared style variables.
 *
 * @example
 * ```html
 * <lib-dropdown
 *   id="country"
 *   name="country"
 *   label="Country"
 *   [options]="countryOptions"
 *   [required]="true"
 *   [(ngModel)]="selectedCountry"
 * ></lib-dropdown>
 * ```
 */
@Component({
  selector: 'lib-dropdown',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dropdown.component.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DropdownComponent),
      multi: true,
    },
  ],
})
export class DropdownComponent implements ControlValueAccessor {
  /**
   * Unique identifier for the dropdown
   */
  @Input() id = '';

  /**
   * Name attribute for the dropdown
   */
  @Input() name = '';

  /**
   * Options to display in the dropdown
   */
  @Input() options: DropdownOption[] = [];

  /**
   * Placeholder text when no option is selected
   */
  @Input() placeholder = 'Select an option';

  /**
   * Label text displayed above the dropdown
   */
  @Input() label = '';

  /**
   * Error message to display
   */
  @Input() error = '';

  /**
   * Whether the dropdown is disabled
   */
  @Input() disabled = false;

  /**
   * Whether the dropdown is required
   */
  @Input() required = false;

  /**
   * Size variant of the dropdown
   */
  @Input() size: DropdownSize = 'medium';

  /**
   * Change event emitter
   */
  @Output() changed = new EventEmitter<string>();

  /**
   * Blur event emitter
   */
  @Output() blurred = new EventEmitter<FocusEvent>();

  /**
   * Focus event emitter
   */
  @Output() focused = new EventEmitter<FocusEvent>();

  /**
   * Internal value
   */
  value = '';

  /**
   * Focused state for styling
   */
  isFocused = false;

  /**
   * Change callback for ControlValueAccessor
   */
  private onChange: (value: string) => void = () => {};

  /**
   * Touch callback for ControlValueAccessor
   */
  private onTouched: () => void = () => {};

  /**
   * Error element ID for aria-describedby
   */
  get errorId(): string {
    return `${this.id}-error`;
  }

  /**
   * Container styles using shared variables
   */
  get containerStyles(): Record<string, string> {
    return {
      ...formFieldStyles.container,
    };
  }

  /**
   * Label styles using shared variables
   */
  get labelStyles(): Record<string, string> {
    return {
      ...formFieldStyles.label,
    };
  }

  /**
   * Required indicator styles
   */
  get requiredStyles(): Record<string, string> {
    return {
      ...formFieldStyles.requiredIndicator,
    };
  }

  /**
   * Select wrapper styles for custom arrow positioning
   */
  get selectWrapperStyles(): Record<string, string> {
    return {
      position: 'relative',
      display: 'inline-block',
      width: '100%',
    };
  }

  /**
   * Size-specific styles with some hardcoded values
   */
  get sizeStyles(): Record<string, string> {
    // Hardcoded size mappings for precise control
    const sizeMap: Record<DropdownSize, Record<string, string>> = {
      small: {
        padding: `${spacing.sm} ${spacing.lg}`,
        paddingRight: '2rem', // Hardcoded for arrow space
        fontSize: fontSizes.sm,
        minHeight: '32px', // Hardcoded minimum height
      },
      medium: {
        padding: `${spacing.md} ${spacing.lg}`,
        paddingRight: '2.5rem', // Hardcoded for arrow space
        fontSize: fontSizes.base,
        minHeight: '40px', // Hardcoded minimum height
      },
      large: {
        padding: `${spacing.lg} ${spacing.xl}`,
        paddingRight: '3rem', // Hardcoded for arrow space
        fontSize: fontSizes.lg,
        minHeight: '48px', // Hardcoded minimum height
      },
    };
    return sizeMap[this.size];
  }

  /**
   * Select element styles using CSS-in-JS
   * Combines shared variables with hardcoded values
   */
  get selectStyles(): Record<string, string> {
    const hasError = !!this.error;
    const borderColor = hasError
      ? colors.borderError
      : this.isFocused
        ? colors.borderFocus
        : colors.border;

    return {
      // From shared variables
      ...this.sizeStyles,
      color: this.disabled ? colors.textDisabled : colors.textPrimary,
      backgroundColor: this.disabled ? colors.bgDisabled : colors.bgWhite,
      borderColor: borderColor,
      borderRadius: borderRadius.default,
      lineHeight: lineHeights.base,
      fontWeight: fontWeights.normal,

      // Hardcoded values for specific select styling
      width: '100%',
      border: `1px solid ${borderColor}`,
      appearance: 'none',
      WebkitAppearance: 'none',
      MozAppearance: 'none',
      cursor: this.disabled ? 'not-allowed' : 'pointer',
      transition: `border-color ${transitions.base}, box-shadow ${transitions.base}`,
      outline: 'none',
      backgroundImage: 'none', // Remove default arrow
      boxShadow: this.isFocused && !hasError
        ? `${shadows.focus} ${colors.focusRing}`
        : 'none',
    };
  }

  /**
   * Custom dropdown arrow styles (hardcoded for visual consistency)
   */
  get arrowStyles(): Record<string, string> {
    // Position values are hardcoded for precise placement
    const rightPositionMap: Record<DropdownSize, string> = {
      small: '8px',
      medium: '12px',
      large: '16px',
    };

    return {
      position: 'absolute',
      top: '50%',
      right: rightPositionMap[this.size],
      transform: 'translateY(-50%)',
      pointerEvents: 'none',
      width: '0',
      height: '0',
      // Hardcoded triangle arrow using CSS borders
      borderLeft: '5px solid transparent',
      borderRight: '5px solid transparent',
      borderTop: `6px solid ${this.disabled ? colors.textDisabled : colors.textSecondary}`,
    };
  }

  /**
   * Error message styles
   */
  get errorStyles(): Record<string, string> {
    return {
      ...formFieldStyles.errorMessage,
    };
  }

  /**
   * Write value from form control
   */
  writeValue(value: string): void {
    this.value = value ?? '';
  }

  /**
   * Register change callback
   */
  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  /**
   * Register touch callback
   */
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  /**
   * Set disabled state
   */
  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  /**
   * Handle select change
   */
  onSelectChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.value = target.value;
    this.onChange(this.value);
    this.changed.emit(this.value);
  }

  /**
   * Handle blur event
   */
  onBlur(event: FocusEvent): void {
    this.isFocused = false;
    this.onTouched();
    this.blurred.emit(event);
  }

  /**
   * Handle focus event
   */
  onFocus(event: FocusEvent): void {
    this.isFocused = true;
    this.focused.emit(event);
  }
}
