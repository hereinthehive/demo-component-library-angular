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

/**
 * Input field types
 */
export type InputFieldType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'url';

/**
 * Input Field Component
 *
 * A form input component with label, error state, and accessibility support.
 *
 * @example
 * ```html
 * <lib-input-field
 *   id="email"
 *   name="email"
 *   type="email"
 *   label="Email Address"
 *   [required]="true"
 *   [(ngModel)]="email"
 * ></lib-input-field>
 * ```
 */
@Component({
  selector: 'lib-input-field',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './input-field.component.html',
  styleUrls: ['./input-field.component.css'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputFieldComponent),
      multi: true,
    },
  ],
})
export class InputFieldComponent implements ControlValueAccessor {
  /**
   * Unique identifier for the input
   */
  @Input() id = '';

  /**
   * Name attribute for the input
   */
  @Input() name = '';

  /**
   * Input type
   */
  @Input() type: InputFieldType = 'text';

  /**
   * Placeholder text
   */
  @Input() placeholder = '';

  /**
   * Label text displayed above the input
   */
  @Input() label = '';

  /**
   * Error message to display
   */
  @Input() error = '';

  /**
   * Whether the input is disabled
   */
  @Input() disabled = false;

  /**
   * Whether the input is required
   */
  @Input() required = false;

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
   * Handle input change
   */
  onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.value = target.value;
    this.onChange(this.value);
  }

  /**
   * Handle blur event
   */
  onBlur(event: FocusEvent): void {
    this.onTouched();
    this.blurred.emit(event);
  }

  /**
   * Handle focus event
   */
  onFocus(event: FocusEvent): void {
    this.focused.emit(event);
  }
}
