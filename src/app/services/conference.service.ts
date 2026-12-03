import { Injectable } from '@angular/core';
import { CONFERENCES } from '../data/conferences';
import { Conference } from '../models/conference';

@Injectable({
  providedIn: 'root',
})
export class ConferenceService {
  readonly list = CONFERENCES;

  getConferences(): Conference[] {
    return this.list;
  }

  getConferenceById(id: number): Conference | undefined {
    return this.getConferences().find((conference) => conference.id === id);
  }

  reserveSeat(id: number): boolean {
    const conference = this.getConferenceById(id);
    if (!conference || conference.isFull) {
      return false;
    }

    conference.availableSeats--;
    return true;
  }
}
