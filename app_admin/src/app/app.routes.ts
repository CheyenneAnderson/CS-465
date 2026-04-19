import { Routes } from '@angular/router';
import { AddTripComponent } from './add-trip/add-trip.component';
import { EditTrip } from './edit-trip/edit-trip';
import { TripListingComponent } from './trip-listing/trip-listing';

export const routes: Routes = [
	{ path: 'add-trip', component: AddTripComponent },
	{ path: 'edit-trip', component: EditTrip },
	{ path: '', component: TripListingComponent, pathMatch: 'full' }
];
