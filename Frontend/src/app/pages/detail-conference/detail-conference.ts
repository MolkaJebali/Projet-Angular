import { DatePipe, UpperCasePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference.service';

@Component({
  selector: 'app-detail-conference',
  imports: [RouterLink, UpperCasePipe, DatePipe],
  templateUrl: './detail-conference.html',
  styleUrl: './detail-conference.css',
})
export class DetailConference implements OnInit {
  private confService = inject(ConferenceService);
  private currentRoute = inject(ActivatedRoute);

  conference = signal<Conference | undefined>(undefined);
  reservationMessage = signal('');
  reservationSucceeded = signal(false);

  ngOnInit(): void {
    const id = Number(this.currentRoute.snapshot.params['id']);
    this.confService.getConferenceById(id).subscribe({
      next: (data) => this.conference.set(data),
      error: () => this.conference.set(undefined),
    });
  }

  reserveSeat(): void {
    const conf = this.conference();
    if (!conf) {
      return;
    }

    this.confService.reserveSeat(conf.id).subscribe({
      next: (updated) => {
        this.conference.set(updated);
        this.reservationMessage.set('Votre place est réservée.');
        this.reservationSucceeded.set(true);
      },
      error: () => {
        this.reservationMessage.set('Cette conférence est complète.');
        this.reservationSucceeded.set(false);
      },
    });
  }
}
