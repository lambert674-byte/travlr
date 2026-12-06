import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-add-trip',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './add-trip.html',
  styleUrl: './add-trip.css'
})
export class AddTrip {

  private fb = inject(FormBuilder);
  private tripData = inject(TripData);
  private router = inject(Router);

  errorMessage = '';
  saving = false;

  addForm = this.fb.nonNullable.group({
    code: ['', Validators.required],
    name: ['', Validators.required],
    image: ['', Validators.required],
    description: ['', Validators.required],
    description2: ['', Validators.required]
  });

  onSubmit(): void {

    if (this.addForm.invalid || this.saving) {
      this.addForm.markAllAsTouched();
      return;
    }

    this.saving = true;
    this.errorMessage = '';

    this.tripData.addTrip(this.addForm.getRawValue())
      .subscribe({
        next: () => {
          this.router.navigate(['/']);
        },
        error: (error) => {
          this.saving = false;
          this.errorMessage =
            error.error?.message || 'Unable to add trip.';
          console.error('Error adding trip:', error);
        }
      });
  }
}