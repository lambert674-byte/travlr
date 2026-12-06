
import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  ActivatedRoute,
  Router,
  provideRouter,
  convertToParamMap
} from '@angular/router';
import { of, throwError } from 'rxjs';

import { EditTrip } from './edit-trip';
import { TripData } from '../services/trip-data';
import { Trip } from '../models/trip';

describe('EditTrip', () => {
  let component: EditTrip;
  let fixture: ComponentFixture<EditTrip>;
  let tripData: jasmine.SpyObj<TripData>;
  let router: Router;

  const mockTrip: Trip = {
    code: 'MOCK001',
    name: 'Mock Reef Adventure',
    image: 'reef1.jpg',
    description: 'Explore a beautiful coral reef.',
    description2: 'Enjoy guided diving.'
  };

  beforeEach(async () => {
    tripData = jasmine.createSpyObj('TripData', [
      'getTrip',
      'updateTrip'
    ]);

    tripData.getTrip.and.returnValue(of(mockTrip));
    tripData.updateTrip.and.returnValue(of(mockTrip));

    await TestBed.configureTestingModule({
      imports: [EditTrip],
      providers: [
        provideRouter([]),
        { provide: TripData, useValue: tripData },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({
                tripCode: 'MOCK001'
              })
            }
          }
        }
      ]
    }).compileComponents();

    router = TestBed.inject(Router);
    spyOn(router, 'navigate').and.resolveTo(true);

    fixture = TestBed.createComponent(EditTrip);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should retrieve the selected trip', () => {
    expect(tripData.getTrip).toHaveBeenCalledWith('MOCK001');
    expect(component.loading).toBeFalse();
  });

  it('should populate the form with existing trip data', () => {
    expect(component.editForm.getRawValue()).toEqual(mockTrip);
  });

  it('should update a trip and navigate home', () => {
    const updatedTrip: Trip = {
      ...mockTrip,
      name: 'Mock Reef Adventure Deluxe',
      image: 'reef2.jpg'
    };

    tripData.updateTrip.and.returnValue(of(updatedTrip));

    component.editForm.setValue(updatedTrip);
    component.onSubmit();

    expect(tripData.updateTrip).toHaveBeenCalledWith(
      'MOCK001',
      updatedTrip
    );

    expect(router.navigate).toHaveBeenCalledWith(['/']);
  });

  it('should reject invalid form data', () => {
    component.editForm.controls.name.setValue('');
    component.onSubmit();

    expect(component.editForm.invalid).toBeTrue();
    expect(tripData.updateTrip).not.toHaveBeenCalled();
  });

  it('should display an error when updating fails', () => {
    tripData.updateTrip.and.returnValue(
      throwError(() => ({
        error: { message: 'Mock update failure' }
      }))
    );

    component.onSubmit();

    expect(component.errorMessage).toBe('Mock update failure');
    expect(component.saving).toBeFalse();
  });

  it('should display an error when retrieving a trip fails', () => {
    tripData.getTrip.and.returnValue(
      throwError(() => ({
        error: { message: 'Mock retrieval failure' }
      }))
    );

    component.ngOnInit();

    expect(component.errorMessage).toBe('Mock retrieval failure');
    expect(component.loading).toBeFalse();
  });

  it('should prevent submissions while loading', () => {
    component.loading = true;
    component.onSubmit();

    expect(tripData.updateTrip).not.toHaveBeenCalled();
  });

  it('should prevent duplicate submissions', () => {
    component.saving = true;
    component.onSubmit();

    expect(tripData.updateTrip).not.toHaveBeenCalled();
  });
});
