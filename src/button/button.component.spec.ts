import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ButtonComponent } from './button.component';
import { colors, fontSizes, borderRadius } from '../shared/styles';

describe('ButtonComponent', () => {
  let component: ButtonComponent;
  let fixture: ComponentFixture<ButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('default values', () => {
    it('should have primary variant by default', () => {
      expect(component.variant).toBe('primary');
    });

    it('should have medium size by default', () => {
      expect(component.size).toBe('medium');
    });

    it('should have button type by default', () => {
      expect(component.type).toBe('button');
    });

    it('should not be disabled by default', () => {
      expect(component.disabled).toBe(false);
    });

    it('should not be loading by default', () => {
      expect(component.loading).toBe(false);
    });
  });

  describe('isDisabled', () => {
    it('should return true when disabled is true', () => {
      component.disabled = true;
      expect(component.isDisabled).toBe(true);
    });

    it('should return true when loading is true', () => {
      component.loading = true;
      expect(component.isDisabled).toBe(true);
    });

    it('should return false when neither disabled nor loading', () => {
      component.disabled = false;
      component.loading = false;
      expect(component.isDisabled).toBe(false);
    });
  });

  describe('click events', () => {
    it('should emit clicked event when clicked and not disabled', () => {
      const clickSpy = spyOn(component.clicked, 'emit');
      const mockEvent = new MouseEvent('click');

      component.onClick(mockEvent);

      expect(clickSpy).toHaveBeenCalledWith(mockEvent);
    });

    it('should not emit clicked event when disabled', () => {
      component.disabled = true;
      const clickSpy = spyOn(component.clicked, 'emit');
      const mockEvent = new MouseEvent('click');

      component.onClick(mockEvent);

      expect(clickSpy).not.toHaveBeenCalled();
    });

    it('should not emit clicked event when loading', () => {
      component.loading = true;
      const clickSpy = spyOn(component.clicked, 'emit');
      const mockEvent = new MouseEvent('click');

      component.onClick(mockEvent);

      expect(clickSpy).not.toHaveBeenCalled();
    });
  });

  describe('mouse events', () => {
    it('should emit mouseEntered event on mouse enter', () => {
      const enterSpy = spyOn(component.mouseEntered, 'emit');
      const mockEvent = new MouseEvent('mouseenter');

      component.onMouseEnter(mockEvent);

      expect(enterSpy).toHaveBeenCalledWith(mockEvent);
    });

    it('should emit mouseLeft event on mouse leave', () => {
      const leaveSpy = spyOn(component.mouseLeft, 'emit');
      const mockEvent = new MouseEvent('mouseleave');

      component.onMouseLeave(mockEvent);

      expect(leaveSpy).toHaveBeenCalledWith(mockEvent);
    });
  });

  describe('keyboard events', () => {
    it('should not emit clicked when disabled and Enter is pressed', () => {
      component.disabled = true;
      const clickSpy = spyOn(component.clicked, 'emit');
      const mockEvent = new KeyboardEvent('keydown', { key: 'Enter' });

      component.onKeyDown(mockEvent);

      expect(clickSpy).not.toHaveBeenCalled();
    });

    it('should prevent default for Space key', () => {
      const mockEvent = new KeyboardEvent('keydown', { key: ' ' });
      spyOn(mockEvent, 'preventDefault');

      component.onKeyDown(mockEvent);

      expect(mockEvent.preventDefault).toHaveBeenCalled();
    });
  });

  describe('styles', () => {
    it('should return size styles for small', () => {
      component.size = 'small';
      const styles = component.sizeStyles;

      expect(styles['fontSize']).toBe(fontSizes.sm);
      expect(styles['minHeight']).toBe('32px');
    });

    it('should return size styles for medium', () => {
      component.size = 'medium';
      const styles = component.sizeStyles;

      expect(styles['fontSize']).toBe(fontSizes.base);
      expect(styles['minHeight']).toBe('40px');
    });

    it('should return size styles for large', () => {
      component.size = 'large';
      const styles = component.sizeStyles;

      expect(styles['fontSize']).toBe(fontSizes.lg);
      expect(styles['minHeight']).toBe('48px');
    });

    it('should return variant styles for primary', () => {
      component.variant = 'primary';
      const styles = component.variantStyles;

      expect(styles['backgroundColor']).toBe(colors.primary);
    });

    it('should return variant styles for secondary', () => {
      component.variant = 'secondary';
      const styles = component.variantStyles;

      expect(styles['backgroundColor']).toBe(colors.bgWhite);
    });

    it('should return variant styles for danger', () => {
      component.variant = 'danger';
      const styles = component.variantStyles;

      expect(styles['backgroundColor']).toBe(colors.danger);
    });

    it('should return variant styles for ghost', () => {
      component.variant = 'ghost';
      const styles = component.variantStyles;

      expect(styles['backgroundColor']).toBe('transparent');
    });

    it('should use disabled styles when disabled', () => {
      component.disabled = true;
      const styles = component.variantStyles;

      expect(styles['backgroundColor']).toBe(colors.bgDisabled);
      expect(styles['color']).toBe(colors.textDisabled);
    });

    it('should include border radius in combined styles', () => {
      const styles = component.buttonStyles;

      expect(styles['borderRadius']).toBe(borderRadius.default);
    });
  });

  describe('accessibility', () => {
    it('should render with correct aria-disabled when disabled', async () => {
      component.disabled = true;
      fixture.detectChanges();
      await fixture.whenStable();

      const button = fixture.nativeElement.querySelector('button');
      expect(button.getAttribute('aria-disabled')).toBe('true');
    });

    it('should render with correct aria-busy when loading', async () => {
      component.loading = true;
      fixture.detectChanges();
      await fixture.whenStable();

      const button = fixture.nativeElement.querySelector('button');
      expect(button.getAttribute('aria-busy')).toBe('true');
    });

    it('should render with aria-label when provided', async () => {
      component.ariaLabel = 'Custom label';
      fixture.detectChanges();
      await fixture.whenStable();

      const button = fixture.nativeElement.querySelector('button');
      expect(button.getAttribute('aria-label')).toBe('Custom label');
    });
  });

  describe('loading state', () => {
    it('should show spinner when loading', async () => {
      component.loading = true;
      fixture.detectChanges();
      await fixture.whenStable();

      const spinner = fixture.nativeElement.querySelector('.spinner');
      expect(spinner).toBeTruthy();
    });

    it('should not show spinner when not loading', async () => {
      component.loading = false;
      fixture.detectChanges();
      await fixture.whenStable();

      const spinner = fixture.nativeElement.querySelector('.spinner');
      expect(spinner).toBeFalsy();
    });
  });
});
