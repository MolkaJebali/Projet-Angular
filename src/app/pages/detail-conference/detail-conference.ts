import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference.service';

@Component({
  selector: 'app-detail-conference',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './detail-conference.html',
  styleUrl: './detail-conference.css',
})
export class DetailConference implements OnInit {
  conference?: Conference;
  reservationMessage = '';
  reservationSucceeded = false;

  constructor(
    private readonly confService: ConferenceService,
    private readonly currentRoute: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    const id = Number(this.currentRoute.snapshot.params['id']);
    this.conference = this.confService.list.find((conf) => conf.id === id);
  }

  reserveSeat(): void {
    if (!this.conference) {
      return;
    }

    if (this.confService.reserveSeat(this.conference.id)) {
      this.reservationMessage = 'Votre place est réservée. Le nombre de places disponibles a été mis à jour.';
      this.reservationSucceeded = true;
      return;
    }

    this.reservationMessage = 'Cette conférence est complète.';
    this.reservationSucceeded = false;
  }
}
