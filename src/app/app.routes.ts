import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ListeConference } from './pages/liste-conference/liste-conference';
import { DetailConference } from './pages/detail-conference/detail-conference';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'list', component: ListeConference },
  { path: 'conference/:id', component: DetailConference },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
];
