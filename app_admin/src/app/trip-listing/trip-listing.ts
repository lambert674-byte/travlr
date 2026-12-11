import { Component, OnInit, inject } from '@angular/core';
import { TripCard } from '../trip-card/trip-card';
import { Trip } from '../models/trip';
import { TripData } from '../services/trip-data';
import { Authentication } from '../services/authentication';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-trip-listing',
  standalone: true,
  imports: [TripCard, RouterLink],
  templateUrl: './trip-listing.html',
  styleUrl: './trip-listing.css'
})
export class TripListing implements OnInit {

  private tripData = inject(TripData);
  protected auth = inject(Authentication);

  trips: Trip[] = [];
  errorMessage = '';
  successMessage = '';
  deletingCode = '';

  ngOnInit(): void {
    this.loadTrips();
  }

  loadTrips(): void {
    this.errorMessage = '';

    this.tripData.getTrips().subscribe({
      next: (data) => {
        this.trips = data;
        console.log('Trips retrieved from API:', data);
      },
      error: (error) => {
        this.errorMessage = 'Unable to retrieve trips.';
        console.error('Error retrieving trips:', error);
      }
    });
  }

  deleteTrip(trip: Trip): void {

    // Prevent unauthenticated deletion attempts
    if (!this.auth.isLoggedIn()) {
      this.errorMessage = 'Please log in to delete trips.';
      return;
    }

    if (this.deletingCode) {
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete ${trip.name}?`
    );

    if (!confirmed) {
      return;
    }

    this.errorMessage = '';
    this.successMessage = '';
    this.deletingCode = trip.code;

    this.tripData.deleteTrip(trip.code).subscribe({
      next: () => {
        this.deletingCode = '';
        this.successMessage =
          `${trip.name} was successfully deleted.`;

        console.log('Trip deleted:', trip.code);

        this.loadTrips();
      },
      error: (error) => {
        this.deletingCode = '';
        this.errorMessage =
          error.error?.message || 'Unable to delete trip.';

        console.error('Error deleting trip:', error);
      }
    });
  }
}