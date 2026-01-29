import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DropdownComponent, DropdownOption } from './dropdown.component';
import { FormsModule } from '@angular/forms';

describe('DropdownComponent', () => {
  let component: DropdownComponent;
  let fixture: ComponentFixture<DropdownComponent>;

  const mockOptions: DropdownOption[] = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3', disabled: true },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DropdownComponent, FormsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(DropdownComponent);
    component = fixture.componentInstance;
    component.id = 'test-dropdown';
    component.name = 'test';
    component.options = mockOptions;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('default values', () => {
    it('should have medium size by default', () => {
      expect(component.size).toBe('medium');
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

    it('should have default placeholder', () => {
      expect(component.placeholder).toBe('Select an option');
    });
  });

  describe('errorId', () => {
    it('should return correct error id', () => {
      component.id = 'my-dropdown';
      expect(component.errorId).toBe('my-dropdown-error');
    });
  });

  describe('style getters', () => {
    it('should return container styles', () => {
      const styles = component.containerStyles;
      expect(styles['display']).toBe('flex');
      expect(styles['flexDirection']).toBe('column');
    });

    it('should return label styles', () => {
      const styles = component.labelStyles;
      expect(styles['fontWeight']).toBeTruthy();
      expect(styles['fontSize']).toBeTruthy();
    });

    it('should return select styles with proper border color', () => {
      component.error = '';
      component.isFocused = false;
      const styles = component.selectStyles;
      expect(styles['borderRadius']).toBeTruthy();
      expect(styles['cursor']).toBe('pointer');
    });

    it('should show not-allowed cursor when disabled', () => {
      component.disabled = true;
      const styles = component.selectStyles;
      expect(styles['cursor']).toBe('not-allowed');
    });

    it('should apply different sizes', () => {
      component.size = 'small';
      expect(component.sizeStyles['minHeight']).toBe('32px');

      component.size = 'medium';
      expect(component.sizeStyles['minHeight']).toBe('40px');

      component.size = 'large';
      expect(component.sizeStyles['minHeight']).toBe('48px');
    });

    it('should return arrow styles', () => {
      const styles = component.arrowStyles;
      expect(styles['position']).toBe('absolute');
      expect(styles['pointerEvents']).toBe('none');
    });
  });

  describe('ControlValueAccessor', () => {
    it('should write value', () => {
      component.writeValue('option1');
      expect(component.value).toBe('option1');
    });

    it('should handle null value', () => {
      component.writeValue(null as unknown as string);
      expect(component.value).toBe('');
    });

    it('should register onChange', () => {
      const mockFn = jasmine.createSpy('onChange');
      component.registerOnChange(mockFn);

      const event = { target: { value: 'option2' } } as unknown as Event;
      component.onSelectChange(event);

      expect(mockFn).toHaveBeenCalledWith('option2');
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
    it('should emit changed event on select change', () => {
      const changeSpy = spyOn(component.changed, 'emit');
      const mockEvent = { target: { value: 'option1' } } as unknown as Event;

      component.onSelectChange(mockEvent);

      expect(changeSpy).toHaveBeenCalledWith('option1');
    });

    it('should emit blurred event on blur', () => {
      const blurSpy = spyOn(component.blurred, 'emit');
      const mockEvent = {} as FocusEvent;

      component.onBlur(mockEvent);

      expect(blurSpy).toHaveBeenCalledWith(mockEvent);
      expect(component.isFocused).toBe(false);
    });

    it('should emit focused event on focus', () => {
      const focusSpy = spyOn(component.focused, 'emit');
      const mockEvent = {} as FocusEvent;

      component.onFocus(mockEvent);

      expect(focusSpy).toHaveBeenCalledWith(mockEvent);
      expect(component.isFocused).toBe(true);
    });
  });

  describe('rendering', () => {
    it('should render select element', () => {
      const select = fixture.nativeElement.querySelector('select');
      expect(select).toBeTruthy();
    });

    it('should render options', () => {
      const options = fixture.nativeElement.querySelectorAll('option');
      // +1 for placeholder option
      expect(options.length).toBe(mockOptions.length + 1);
    });

    it('should render placeholder as first option', () => {
      const firstOption = fixture.nativeElement.querySelector('option');
      expect(firstOption.textContent).toContain('Select an option');
    });

    it('should render custom placeholder', async () => {
      component.placeholder = 'Choose one';
      fixture.detectChanges();
      await fixture.whenStable();

      const firstOption = fixture.nativeElement.querySelector('option');
      expect(firstOption.textContent).toContain('Choose one');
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

      const requiredSpan = fixture.nativeElement.querySelector('span[aria-label="required"]');
      expect(requiredSpan).toBeTruthy();
      expect(requiredSpan.textContent).toContain('*');
    });

    it('should show error when provided', async () => {
      component.error = 'This field is required';
      fixture.detectChanges();
      await fixture.whenStable();

      const error = fixture.nativeElement.querySelector('[role="alert"]');
      expect(error).toBeTruthy();
      expect(error.textContent).toContain('This field is required');
    });

    it('should not show error when not provided', async () => {
      component.error = '';
      fixture.detectChanges();
      await fixture.whenStable();

      const error = fixture.nativeElement.querySelector('[role="alert"]');
      expect(error).toBeFalsy();
    });

    it('should render disabled option correctly', () => {
      const options: NodeListOf<HTMLOptionElement> = fixture.nativeElement.querySelectorAll('option');
      const disabledOption = Array.from(options).find(
        (opt) => opt.value === 'option3'
      );
      expect(disabledOption?.disabled).toBe(true);
    });

    it('should render custom arrow indicator', () => {
      const arrow = fixture.nativeElement.querySelector('[aria-hidden="true"]');
      expect(arrow).toBeTruthy();
    });
  });

  describe('accessibility', () => {
    it('should set aria-invalid when error is present', async () => {
      component.error = 'Error message';
      fixture.detectChanges();
      await fixture.whenStable();

      const select = fixture.nativeElement.querySelector('select');
      expect(select.getAttribute('aria-invalid')).toBe('true');
    });

    it('should set aria-describedby when error is present', async () => {
      component.id = 'test-field';
      component.error = 'Error message';
      fixture.detectChanges();
      await fixture.whenStable();

      const select = fixture.nativeElement.querySelector('select');
      expect(select.getAttribute('aria-describedby')).toBe('test-field-error');
    });

    it('should not set aria-describedby when no error', async () => {
      component.error = '';
      fixture.detectChanges();
      await fixture.whenStable();

      const select = fixture.nativeElement.querySelector('select');
      expect(select.getAttribute('aria-describedby')).toBeNull();
    });

    it('should have role="alert" on error message', async () => {
      component.error = 'Error message';
      fixture.detectChanges();
      await fixture.whenStable();

      const error = fixture.nativeElement.querySelector('[role="alert"]');
      expect(error).toBeTruthy();
      expect(error.getAttribute('role')).toBe('alert');
    });

    it('should have aria-hidden on arrow indicator', () => {
      const arrow = fixture.nativeElement.querySelector('[aria-hidden="true"]');
      expect(arrow).toBeTruthy();
    });
  });
});
