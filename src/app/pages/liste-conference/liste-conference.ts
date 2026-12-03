import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference.service';

@Component({
  selector: 'app-liste-conference',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './liste-conference.html',
  styleUrl: './liste-conference.css',
})
export class ListeConference {
  readonly conferences: Conference[];

  constructor(conferenceService: ConferenceService) {
    this.conferences = conferenceService.getConferences();
  }
}
