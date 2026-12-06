import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TripData } from '../services/trip-data';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './edit-trip.html',
  styleUrl: './edit-trip.css'
})
export class EditTrip implements OnInit {

  private fb = inject(FormBuilder);
  private tripData = inject(TripData);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  tripCode = '';
  errorMessage = '';
  loading = true;
  saving = false;

  editForm = this.fb.nonNullable.group({
    code: ['', Validators.required],
    name: ['', Validators.required],
    image: ['', Validators.required],
    description: ['', Validators.required],
    description2: ['', Validators.required]
  });

  ngOnInit(): void {

    this.tripCode = this.route.snapshot.paramMap.get('tripCode') || '';

    if (!this.tripCode) {
      this.errorMessage = 'Trip code is missing.';
      this.loading = false;
      return;
    }

    this.tripData.getTrip(this.tripCode).subscribe({
      next: (trip) => {
        this.editForm.patchValue({
          code: trip.code,
          name: trip.name,
          image: trip.image,
          description: trip.description,
          description2: trip.description2 || ''
        });

        this.loading = false;
      },
      error: (error) => {
        this.errorMessage =
          error.error?.message || 'Unable to retrieve trip.';

        this.loading = false;
        console.error('Error retrieving trip:', error);
      }
    });
  }

  onSubmit(): void {

    if (this.editForm.invalid || this.saving || this.loading) {
      this.editForm.markAllAsTouched();
      return;
    }

    this.saving = true;
    this.errorMessage = '';

    this.tripData.updateTrip(
      this.tripCode,
      this.editForm.getRawValue()
    ).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (error) => {
        this.saving = false;

        this.errorMessage =
          error.error?.message || 'Unable to update trip.';

        console.error('Error updating trip:', error);
      }
    });
  }
}