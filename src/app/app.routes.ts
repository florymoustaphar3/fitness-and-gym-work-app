import { Routes } from '@angular/router';
import { HomeComponentPage } from './pages/home/home-component-page';

export const routes: Routes = [
  { path: '', component: HomeComponentPage },
  { path: '**', redirectTo: '' },
];
