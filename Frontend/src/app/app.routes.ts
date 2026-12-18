import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ListeConference } from './pages/liste-conference/liste-conference';
import { DetailConference } from './pages/detail-conference/detail-conference';
import { OrganizerList } from './components/organizer-list/organizer-list';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'list', component: ListeConference },
  { path: 'conference/:id', component: DetailConference },
  { path: 'organizers', component: OrganizerList },
  { path: '**', component: NotFound },
];
