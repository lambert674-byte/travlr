import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { TripListing } from './trip-listing';
import { TripData } from '../services/trip-data';
import { Authentication } from '../services/authentication';
import { Trip } from '../models/trip';

describe('TripListing', () => {
  let component: TripListing;
  let fixture: ComponentFixture<TripListing>;
  let mockService: jasmine.SpyObj<TripData>;
  let mockAuth: jasmine.SpyObj<Authentication>;

  const mockTrips: Trip[] = [
    {
      code: 'MOCK001',
      name: 'Mock Reef Adventure',
      image: 'reef1.jpg',
      description: 'Explore a beautiful coral reef.',
      description2: 'Enjoy guided diving.'
    },
    {
      code: 'MOCK002',
      name: 'Mock Tropical Escape',
      image: 'reef2.jpg',
      description: 'Explore tropical waters.',
      description2: 'Enjoy ocean scenery.'
    }
  ];

  beforeEach(async () => {
    mockService = jasmine.createSpyObj('TripData', [
      'getTrips',
      'deleteTrip'
    ]);

    mockAuth = jasmine.createSpyObj('Authentication', [
      'isLoggedIn',
      'logout',
      'getCurrentUser'
    ]);

    mockAuth.isLoggedIn.and.returnValue(true);

    mockService.getTrips.and.returnValue(of([...mockTrips]));
    mockService.deleteTrip.and.returnValue(of(void 0));

    await TestBed.configureTestingModule({
      imports: [TripListing],
      providers: [
        provideRouter([]),
        { provide: TripData, useValue: mockService },
        { provide: Authentication, useValue: mockAuth }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TripListing);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the trip listing', () => {
    expect(component).toBeTruthy();
  });

  it('should retrieve trips from the mock service', () => {
    expect(mockService.getTrips).toHaveBeenCalled();
    expect(component.trips.length).toBe(2);
    expect(component.trips).toEqual(mockTrips);
  });

  it('should display both mock trips', () => {
    const content = fixture.nativeElement.textContent;

    expect(content).toContain('Mock Reef Adventure');
    expect(content).toContain('Mock Tropical Escape');
  });

  it('should render two trip cards', () => {
    const cards =
      fixture.nativeElement.querySelectorAll('app-trip-card');

    expect(cards.length).toBe(2);
  });

  it('should handle a failed API request', () => {
    mockService.getTrips.and.returnValue(
      throwError(() => new Error('Mock API failure'))
    );

    component.loadTrips();

    expect(component.errorMessage)
      .toBe('Unable to retrieve trips.');
  });

  it('should delete a trip after confirmation', () => {
    spyOn(window, 'confirm').and.returnValue(true);

    mockService.getTrips.and.returnValue(
      of([mockTrips[1]])
    );

    component.deleteTrip(mockTrips[0]);

    expect(mockService.deleteTrip)
      .toHaveBeenCalledWith('MOCK001');

    expect(component.trips.length).toBe(1);

    expect(component.successMessage)
      .toContain('successfully deleted');
  });

  it('should cancel deletion when not confirmed', () => {
    spyOn(window, 'confirm').and.returnValue(false);

    component.deleteTrip(mockTrips[0]);

    expect(mockService.deleteTrip)
      .not.toHaveBeenCalled();
  });

  it('should handle a failed deletion', () => {
    spyOn(window, 'confirm').and.returnValue(true);

    mockService.deleteTrip.and.returnValue(
      throwError(() => ({
        error: { message: 'Mock deletion failure' }
      }))
    );

    component.deleteTrip(mockTrips[0]);

    expect(component.errorMessage)
      .toBe('Mock deletion failure');

    expect(component.deletingCode).toBe('');
  });

  it('should display Add Trip when logged in', () => {
    mockAuth.isLoggedIn.and.returnValue(true);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent)
      .toContain('Add Trip');
  });

  it('should hide Add Trip when logged out', () => {
    mockAuth.isLoggedIn.and.returnValue(false);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent)
      .not.toContain('Add Trip');
  });

  it('should hide management buttons when logged out', () => {
    mockAuth.isLoggedIn.and.returnValue(false);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent)
      .not.toContain('Edit Trip');

    expect(fixture.nativeElement.textContent)
      .not.toContain('Delete Trip');
  });

  it('should prevent deletion when logged out', () => {
    mockAuth.isLoggedIn.and.returnValue(false);

    spyOn(window, 'confirm').and.returnValue(true);

    component.deleteTrip(mockTrips[0]);

    expect(mockService.deleteTrip)
      .not.toHaveBeenCalled();
  });
});