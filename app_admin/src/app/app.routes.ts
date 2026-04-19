import { Routes } from '@angular/router';
import { AddTripComponent } from './add-trip/add-trip.component';
import { EditTrip } from './edit-trip/edit-trip';
import { LoginComponent } from './login/login.component';
import { TripListingComponent } from './trip-listing/trip-listing';

export const routes: Routes = [
	{ path: 'add-trip', component: AddTripComponent },
	{ path: 'edit-trip', component: EditTrip },
	{ path: 'login', component: LoginComponent },
	{ path: '', component: TripListingComponent, pathMatch: 'full' }
];
