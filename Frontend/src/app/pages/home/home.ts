import { DatePipe, UpperCasePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { OrganizerList } from '../../components/organizer-list/organizer-list';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference.service';

@Component({
  selector: 'app-home',
  imports: [FormsModule, RouterLink, UpperCasePipe, DatePipe, OrganizerList],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private conferenceService = inject(ConferenceService);

  conferences = signal<Conference[]>([]);
  searchTitle = '';
  errorMessage = signal('');

  ngOnInit(): void {
    this.loadConferences();
  }

  loadConferences(): void {
    this.conferenceService.getConferences().subscribe({
      next: (data) => {
        this.conferences.set(data);
        this.errorMessage.set('');
      },
      error: () => {
        this.errorMessage.set('Impossible de contacter le backend (http://localhost:8080).');
      },
    });
  }

  search(): void {
    this.conferenceService.getConferences(this.searchTitle.trim()).subscribe({
      next: (data) => this.conferences.set(data),
      error: () => this.errorMessage.set('Erreur lors de la recherche.'),
    });
  }
}
