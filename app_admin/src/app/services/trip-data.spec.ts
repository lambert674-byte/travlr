import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  provideHttpClientTesting,
  HttpTestingController
} from '@angular/common/http/testing';

import { TripData } from './trip-data';
import { Trip } from '../models/trip';

describe('TripData', () => {
  let service: TripData;
  let httpMock: HttpTestingController;

  const apiUrl = '/api/trips';

  const mockTrip: Trip = {
    code: 'MOCK001',
    name: 'Mock Reef Adventure',
    image: 'reef1.jpg',
    description: 'Explore a beautiful coral reef.',
    description2: 'Enjoy guided diving.'
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        TripData,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(TripData);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create the service', () => {
    expect(service).toBeTruthy();
  });

  it('should retrieve all trips using GET', () => {
    service.getTrips().subscribe(trips => {
      expect(trips.length).toBe(1);
      expect(trips).toEqual([mockTrip]);
    });

    const request = httpMock.expectOne(apiUrl);

    expect(request.request.method).toBe('GET');

    request.flush([mockTrip]);
  });

  it('should retrieve a single trip using GET', () => {
    service.getTrip(mockTrip.code).subscribe(trip => {
      expect(trip).toEqual(mockTrip);
    });

    const request = httpMock.expectOne(
      `${apiUrl}/${mockTrip.code}`
    );

    expect(request.request.method).toBe('GET');

    request.flush(mockTrip);
  });

  it('should create a trip using POST', () => {
    service.addTrip(mockTrip).subscribe(trip => {
      expect(trip).toEqual(mockTrip);
    });

    const request = httpMock.expectOne(apiUrl);

    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(mockTrip);

    request.flush(mockTrip, {
      status: 201,
      statusText: 'Created'
    });
  });

  it('should update a trip using PUT', () => {
    const updatedTrip: Trip = {
      ...mockTrip,
      name: 'Updated Mock Reef Adventure'
    };

    service.updateTrip(
      mockTrip.code,
      updatedTrip
    ).subscribe(trip => {
      expect(trip).toEqual(updatedTrip);
    });

    const request = httpMock.expectOne(
      `${apiUrl}/${mockTrip.code}`
    );

    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual(updatedTrip);

    request.flush(updatedTrip);
  });

  it('should delete a trip using DELETE', () => {
    let completed = false;

    service.deleteTrip(mockTrip.code).subscribe({
      complete: () => {
        completed = true;
      }
    });

    const request = httpMock.expectOne(
      `${apiUrl}/${mockTrip.code}`
    );

    expect(request.request.method).toBe('DELETE');

    request.flush(null, {
      status: 204,
      statusText: 'No Content'
    });

    expect(completed).toBeTrue();
  });

  it('should handle a missing trip', () => {
    service.getTrip('MISSING001').subscribe({
      next: () => fail('Expected a 404 response'),
      error: error => {
        expect(error.status).toBe(404);
      }
    });

    const request = httpMock.expectOne(
      `${apiUrl}/MISSING001`
    );

    request.flush(
      { message: 'Trip not found' },
      {
        status: 404,
        statusText: 'Not Found'
      }
    );
  });
});