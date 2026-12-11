import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './trip-card.html',
  styleUrl: './trip-card.css'
})
export class TripCard {

  @Input({ required: true }) trip!: Trip;
  @Input() deleting = false;
  @Input() canManage = false;

  @Output() deleteRequested = new EventEmitter<Trip>();

  onDelete(): void {

    // Only authenticated users can request deletion
    if (!this.canManage || this.deleting) {
      return;
    }

    this.deleteRequested.emit(this.trip);
  }
}