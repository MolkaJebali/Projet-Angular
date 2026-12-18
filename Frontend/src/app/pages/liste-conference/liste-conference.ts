import { DatePipe, UpperCasePipe } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Conference } from '../../models/conference';
import { Organizer } from '../../models/organizer';
import { ConferenceService } from '../../services/conference.service';
import { OrganizerService } from '../../services/organizer.service';

@Component({
  selector: 'app-liste-conference',
  imports: [RouterLink, ReactiveFormsModule, UpperCasePipe, DatePipe],
  templateUrl: './liste-conference.html',
  styleUrl: './liste-conference.css',
})
export class ListeConference implements OnInit {
  private conferenceService = inject(ConferenceService);
  private organizerService = inject(OrganizerService);
  private fb = inject(FormBuilder);

  conferences = signal<Conference[]>([]);
  organizers = signal<Organizer[]>([]);
  showForm = signal(false);
  errorMessage = signal('');

  conferenceForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    date: ['', Validators.required],
    nbrMax: [50, [Validators.required, Validators.min(1)]],
    description: [''],
    picture: ['https://picsum.photos/seed/conf7/640/360'],
    organizerId: [''],
  });

  ngOnInit(): void {
    this.conferenceService.getConferences().subscribe({
      next: (data) => this.conferences.set(data),
      error: () => this.errorMessage.set('Impossible de charger les conférences.'),
    });

    this.organizerService.getOrganizers().subscribe({
      next: (data) => this.organizers.set(data),
    });
  }

  toggleForm(): void {
    this.showForm.update((v) => !v);
    this.errorMessage.set('');
  }

  addConference(): void {
    if (this.conferenceForm.invalid) {
      return;
    }

    const val = this.conferenceForm.getRawValue();
    const orgId = Number(val.organizerId);
    const organizers = orgId ? [{ id: orgId } as Organizer] : [];

    this.conferenceService
      .addConference({
        title: val.title ?? '',
        date: val.date ?? '',
        nbrMax: Number(val.nbrMax),
        nbrReservation: 0,
        description: val.description ?? '',
        picture: val.picture || 'https://picsum.photos/seed/conf7/640/360',
        organizers,
      })
      .subscribe({
        next: (created) => {
          this.conferences.update((list) => [...list, created]);
          this.conferenceForm.reset({
            title: '',
            date: '',
            nbrMax: 50,
            description: '',
            picture: 'https://picsum.photos/seed/conf7/640/360',
            organizerId: '',
          });
          this.showForm.set(false);
          this.errorMessage.set('');
        },
        error: () => this.errorMessage.set("Erreur lors de l'ajout de la conférence."),
      });
  }

  deleteConference(id: number): void {
    this.conferenceService.deleteConference(id).subscribe({
      next: () => {
        this.conferences.update((list) => list.filter((c) => c.id !== id));
      },
      error: () => this.errorMessage.set('Impossible de supprimer la conférence.'),
    });
  }
}
