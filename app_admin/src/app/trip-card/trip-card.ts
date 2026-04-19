import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Trip } from '../models/trip';
import { AuthenticationService } from '../services/authentication.service';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trip-card.html',
  styleUrl: './trip-card.css',
})
export class TripCardComponent implements OnInit {
  @Input('trip') trip: any;

  constructor(
    private router: Router,
    private authenticationService: AuthenticationService
  ) {}

  imageUrl(image: string): string {
    if (!image) {
      return '';
    }

    let normalizedImage = image.trim();
    normalizedImage = normalizedImage.replace(/^assets\//, '').replace(/^images\//, '');

    if (!/\.[a-zA-Z0-9]+$/.test(normalizedImage)) {
      normalizedImage = `${normalizedImage}.jpg`;
    }

    return `assets/images/${normalizedImage}`;
  }

  ngOnInit(): void {
  }

  public editTrip(trip: Trip): void {
    localStorage.removeItem('tripCode');
    localStorage.setItem('tripCode', trip.code);
    this.router.navigate(['edit-trip']);
  }

  public isLoggedIn(): boolean {
    return this.authenticationService.isLoggedIn();
  }
}
