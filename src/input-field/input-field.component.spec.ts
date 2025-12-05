import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InputFieldComponent } from './input-field.component';
import { FormsModule } from '@angular/forms';

describe('InputFieldComponent', () => {
  let component: InputFieldComponent;
  let fixture: ComponentFixture<InputFieldComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputFieldComponent, FormsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(InputFieldComponent);
    component = fixture.componentInstance;
    component.id = 'test-input';
    component.name = 'test';
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('default values', () => {
    it('should have text type by default', () => {
      expect(component.type).toBe('text');
    });

    it('should not be disabled by default', () => {
      expect(component.disabled).toBe(false);
    });

    it('should not be required by default', () => {
      expect(component.required).toBe(false);
    });

    it('should have empty value by default', () => {
      expect(component.value).toBe('');
    });
  });

  describe('errorId', () => {
    it('should return correct error id', () => {
      component.id = 'my-input';
      expect(component.errorId).toBe('my-input-error');
    });
  });

  describe('ControlValueAccessor', () => {
    it('should write value', () => {
      component.writeValue('test value');
      expect(component.value).toBe('test value');
    });

    it('should handle null value', () => {
      component.writeValue(null as unknown as string);
      expect(component.value).toBe('');
    });

    it('should register onChange', () => {
      const mockFn = jasmine.createSpy('onChange');
      component.registerOnChange(mockFn);

      // Trigger input
      const event = { target: { value: 'test' } } as unknown as Event;
      component.onInput(event);

      expect(mockFn).toHaveBeenCalledWith('test');
    });

    it('should register onTouched', () => {
      const mockFn = jasmine.createSpy('onTouched');
      component.registerOnTouched(mockFn);

      component.onBlur({} as FocusEvent);

      expect(mockFn).toHaveBeenCalled();
    });

    it('should set disabled state', () => {
      component.setDisabledState(true);
      expect(component.disabled).toBe(true);

      component.setDisabledState(false);
      expect(component.disabled).toBe(false);
    });
  });

  describe('events', () => {
    it('should emit blurred event on blur', () => {
      const blurSpy = spyOn(component.blurred, 'emit');
      const mockEvent = {} as FocusEvent;

      component.onBlur(mockEvent);

      expect(blurSpy).toHaveBeenCalledWith(mockEvent);
    });

    it('should emit focused event on focus', () => {
      const focusSpy = spyOn(component.focused, 'emit');
      const mockEvent = {} as FocusEvent;

      component.onFocus(mockEvent);

      expect(focusSpy).toHaveBeenCalledWith(mockEvent);
    });
  });

  describe('rendering', () => {
    it('should render input element', () => {
      const input = fixture.nativeElement.querySelector('input');
      expect(input).toBeTruthy();
    });

    it('should render label when provided', async () => {
      component.label = 'Test Label';
      fixture.detectChanges();
      await fixture.whenStable();

      const label = fixture.nativeElement.querySelector('label');
      expect(label).toBeTruthy();
      expect(label.textContent).toContain('Test Label');
    });

    it('should not render label when not provided', async () => {
      component.label = '';
      fixture.detectChanges();
      await fixture.whenStable();

      const label = fixture.nativeElement.querySelector('label');
      expect(label).toBeFalsy();
    });

    it('should show required indicator when required', async () => {
      component.label = 'Test Label';
      component.required = true;
      fixture.detectChanges();
      await fixture.whenStable();

      const required = fixture.nativeElement.querySelector('.required');
      expect(required).toBeTruthy();
    });

    it('should show error when provided', async () => {
      component.error = 'This field is required';
      fixture.detectChanges();
      await fixture.whenStable();

      const error = fixture.nativeElement.querySelector('.error');
      expect(error).toBeTruthy();
      expect(error.textContent).toContain('This field is required');
    });

    it('should not show error when not provided', async () => {
      component.error = '';
      fixture.detectChanges();
      await fixture.whenStable();

      const error = fixture.nativeElement.querySelector('.error');
      expect(error).toBeFalsy();
    });
  });

  describe('accessibility', () => {
    it('should set aria-invalid when error is present', async () => {
      component.error = 'Error message';
      fixture.detectChanges();
      await fixture.whenStable();

      const input = fixture.nativeElement.querySelector('input');
      expect(input.getAttribute('aria-invalid')).toBe('true');
    });

    it('should set aria-describedby when error is present', async () => {
      component.id = 'test-field';
      component.error = 'Error message';
      fixture.detectChanges();
      await fixture.whenStable();

      const input = fixture.nativeElement.querySelector('input');
      expect(input.getAttribute('aria-describedby')).toBe('test-field-error');
    });

    it('should not set aria-describedby when no error', async () => {
      component.error = '';
      fixture.detectChanges();
      await fixture.whenStable();

      const input = fixture.nativeElement.querySelector('input');
      expect(input.getAttribute('aria-describedby')).toBeNull();
    });

    it('should have role="alert" on error message', async () => {
      component.error = 'Error message';
      fixture.detectChanges();
      await fixture.whenStable();

      const error = fixture.nativeElement.querySelector('.error');
      expect(error).toBeTruthy();
      expect(error.getAttribute('role')).toBe('alert');
    });
  });
});
