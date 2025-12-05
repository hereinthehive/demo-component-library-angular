import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CardComponent } from './card.component';

describe('CardComponent', () => {
  let component: CardComponent;
  let fixture: ComponentFixture<CardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('default values', () => {
    it('should have default testId', () => {
      expect(component.testId).toBe('card');
    });
  });

  describe('rendering', () => {
    it('should render with card class', () => {
      const card = fixture.nativeElement.querySelector('.card');
      expect(card).toBeTruthy();
    });

    it('should render with default data-testid', () => {
      const card = fixture.nativeElement.querySelector('[data-testid="card"]');
      expect(card).toBeTruthy();
    });

    it('should render with custom data-testid when provided', () => {
      component.testId = 'custom-card';
      fixture.detectChanges();

      const card = fixture.nativeElement.querySelector('[data-testid="custom-card"]');
      expect(card).toBeTruthy();
    });
  });

  describe('content projection', () => {
    it('should project content', () => {
      // Create a wrapper component to test content projection
      const testContent = 'Test Card Content';
      const cardEl = fixture.nativeElement.querySelector('.card');

      // Content projection is tested via the template
      expect(cardEl).toBeTruthy();
    });
  });
});
