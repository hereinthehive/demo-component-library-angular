import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TestBlockComponent } from './test-block.component';

describe('TestBlockComponent', () => {
  let component: TestBlockComponent;
  let fixture: ComponentFixture<TestBlockComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestBlockComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestBlockComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('default values', () => {
    it('should have default state', () => {
      expect(component.state).toBe('default');
    });

    it('should have default testId', () => {
      expect(component.testId).toBe('testBlock');
    });
  });

  describe('cssClasses', () => {
    it('should return test-block class for default state', () => {
      component.state = 'default';
      expect(component.cssClasses).toBe('test-block');
    });

    it('should include inactive class for inactive state', () => {
      component.state = 'inactive';
      expect(component.cssClasses).toBe('test-block inactive');
    });
  });

  describe('rendering', () => {
    it('should render with test-block class', () => {
      const block = fixture.nativeElement.querySelector('.test-block');
      expect(block).toBeTruthy();
    });

    it('should render with default data-testid', () => {
      const block = fixture.nativeElement.querySelector('[data-testid="testBlock"]');
      expect(block).toBeTruthy();
    });

    it('should render with custom data-testid when provided', () => {
      component.testId = 'custom-block';
      fixture.detectChanges();

      const block = fixture.nativeElement.querySelector('[data-testid="custom-block"]');
      expect(block).toBeTruthy();
    });

    it('should render with data-state attribute', () => {
      component.state = 'default';
      fixture.detectChanges();

      const block = fixture.nativeElement.querySelector('[data-state="default"]');
      expect(block).toBeTruthy();
    });

    it('should render inactive state correctly', () => {
      component.state = 'inactive';
      fixture.detectChanges();

      const block = fixture.nativeElement.querySelector('.test-block.inactive');
      expect(block).toBeTruthy();
    });
  });
});
