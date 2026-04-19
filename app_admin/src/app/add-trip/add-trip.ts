import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TripDataService } from '../services/trip-data.service';

@Component({
  selector: 'app-add-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-trip.html',
  styleUrl: './add-trip.css'
})
export class AddTripComponent implements OnInit {
  public addForm!: FormGroup;
  submitted = false;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private tripService: TripDataService
  ) {}

  ngOnInit(): void {
    this.addForm = this.formBuilder.group({
      _id: [''],
      code: ['', Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  public onSubmit(): void {
    this.submitted = true;
    if (this.addForm.valid) {
      const formData = this.addForm.value;
      const rawImage = (formData.image || '').toString().trim();
      const imageNameOnly = rawImage
        .replace(/^assets\//, '')
        .replace(/^images\//, '');
      const hasExtension = /\.[a-zA-Z0-9]+$/.test(imageNameOnly);
      const normalizedFileName = hasExtension ? imageNameOnly : `${imageNameOnly}.jpg`;
      formData.image = `images/${normalizedFileName}`;

      this.tripService.addTrip(formData)
        .subscribe({
          next: (data: any) => {
            console.log(data);
            this.router.navigateByUrl('/');
          },
          error: (error: any) => {
            console.log('Error: ' + error);
          }
        });
    }
  }

  get f() {
    return this.addForm.controls;
  }
}
