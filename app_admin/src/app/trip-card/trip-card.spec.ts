import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TripCard } from './trip-card';
import { Trip } from '../models/trip';

describe('TripCard', () => {
  let component: TripCard;
  let fixture: ComponentFixture<TripCard>;

  const mockTrip: Trip = {
    code: 'MOCK001',
    name: 'Mock Reef Adventure',
    image: 'reef1.jpg',
    description: 'Explore a beautiful coral reef.',
    description2: 'Enjoy a guided diving experience.'
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TripCard],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(TripCard);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('trip', mockTrip);
    fixture.componentRef.setInput('canManage', true);
    fixture.detectChanges();
  });

  it('should create the trip card', () => {
    expect(component).toBeTruthy();
  });

  it('should display the trip name', () => {
    expect(fixture.nativeElement.textContent)
      .toContain(mockTrip.name);
  });

  it('should display the trip code', () => {
    expect(fixture.nativeElement.textContent)
      .toContain(mockTrip.code);
  });

  it('should display the trip description', () => {
    expect(fixture.nativeElement.textContent)
      .toContain(mockTrip.description);
  });

  it('should display the correct trip image', () => {
    const image = fixture.nativeElement.querySelector('img');

    expect(image).toBeTruthy();
    expect(image.getAttribute('src'))
      .toContain(mockTrip.image);
  });

  it('should emit the selected trip when deleting', () => {
    spyOn(component.deleteRequested, 'emit');

    component.onDelete();

    expect(component.deleteRequested.emit)
      .toHaveBeenCalledWith(mockTrip);
  });

  it('should prevent unauthorized deletion', () => {
    fixture.componentRef.setInput('canManage', false);
    fixture.detectChanges();

    spyOn(component.deleteRequested, 'emit');

    component.onDelete();

    expect(component.deleteRequested.emit)
      .not.toHaveBeenCalled();
  });

  it('should hide management buttons when logged out', () => {
    fixture.componentRef.setInput('canManage', false);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.btn-danger'))
      .toBeNull();

    expect(fixture.nativeElement.querySelector('.btn-primary'))
      .toBeNull();
  });

  it('should prevent duplicate deletion requests', () => {
    fixture.componentRef.setInput('deleting', true);
    fixture.detectChanges();

    spyOn(component.deleteRequested, 'emit');

    component.onDelete();

    expect(component.deleteRequested.emit)
      .not.toHaveBeenCalled();
  });
});