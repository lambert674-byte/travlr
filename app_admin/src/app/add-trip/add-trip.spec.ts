
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { of, throwError } from 'rxjs';

import { AddTrip } from './add-trip';
import { TripData } from '../services/trip-data';
import { Trip } from '../models/trip';

describe('AddTrip', () => {
  let component: AddTrip;
  let fixture: ComponentFixture<AddTrip>;
  let tripData: jasmine.SpyObj<TripData>;
  let router: Router;

  const mockTrip: Trip = {
    code: 'MOCK003',
    name: 'Mock Bali Adventure',
    image: 'reef1.jpg',
    description: 'Explore beautiful coral reefs.',
    description2: 'Enjoy guided diving.'
  };

  beforeEach(async () => {
    tripData = jasmine.createSpyObj('TripData', ['addTrip']);
    tripData.addTrip.and.returnValue(of(mockTrip));

    await TestBed.configureTestingModule({
      imports: [AddTrip],
      providers: [
        provideRouter([]),
        { provide: TripData, useValue: tripData }
      ]
    }).compileComponents();

    router = TestBed.inject(Router);
    spyOn(router, 'navigate').and.resolveTo(true);

    fixture = TestBed.createComponent(AddTrip);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should reject an empty form', () => {
    expect(component.addForm.invalid).toBeTrue();

    component.onSubmit();

    expect(tripData.addTrip).not.toHaveBeenCalled();
  });

  it('should accept valid trip data', () => {
    component.addForm.setValue(mockTrip);

    expect(component.addForm.valid).toBeTrue();
  });

  it('should submit a valid trip and navigate home', () => {
    component.addForm.setValue(mockTrip);
    component.onSubmit();

    expect(tripData.addTrip).toHaveBeenCalledWith(mockTrip);
    expect(router.navigate).toHaveBeenCalledWith(['/']);
  });

  it('should display an API error when adding fails', () => {
    tripData.addTrip.and.returnValue(
      throwError(() => ({
        error: { message: 'Mock add failure' }
      }))
    );

    component.addForm.setValue(mockTrip);
    component.onSubmit();

    expect(component.errorMessage).toBe('Mock add failure');
    expect(component.saving).toBeFalse();
  });

  it('should prevent duplicate submissions', () => {
    component.addForm.setValue(mockTrip);
    component.saving = true;

    component.onSubmit();

    expect(tripData.addTrip).not.toHaveBeenCalled();
  });
});
