import { Component } from '@angular/core';
import { OrganizerList } from '../../components/organizer-list/organizer-list';
import { ConferenceService } from '../../services/conference.service';
import { RouterLink } from '@angular/router';
import { Conference } from '../../models/conference';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [OrganizerList, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  readonly conferences: Conference[];
  searchTerm = '';

  constructor(private readonly conferenceService: ConferenceService) {
    this.conferences = this.conferenceService.getConferences();
  }

  get filteredConferences(): Conference[] {
    const query = this.normalizeSearchText(this.searchTerm.trim());
    if (!query) {
      return this.conferences;
    }

    return this.conferences.filter((conference) =>
      this.normalizeSearchText(`${conference.id} ${conference.title} ${conference.location}`).includes(query),
    );
  }

  onSearchInput(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      this.searchTerm = event.target.value;
    }
  }

  searchConferences(event: Event): void {
    event.preventDefault();
    this.searchTerm = this.searchTerm.trim();
  }

  private normalizeSearchText(value: string): string {
    return value
      .toLocaleLowerCase('fr')
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '');
  }
}
