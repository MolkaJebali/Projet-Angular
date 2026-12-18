import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Organizer } from '../../models/organizer';
import { OrganizerService } from '../../services/organizer.service';

@Component({
  selector: 'app-organizer-list',
  imports: [ReactiveFormsModule],
  templateUrl: './organizer-list.html',
  styleUrl: './organizer-list.css',
})
export class OrganizerList implements OnInit {
  private organizerService = inject(OrganizerService);
  private fb = inject(FormBuilder);

  organizers = signal<Organizer[]>([]);
  showForm = signal(false);
  errorMessage = signal('');

  organizerForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    university: ['', Validators.required],
    picture: ['/images/organizers/amira-ben-youssef.svg'],
  });

  formStatus = toSignal(this.organizerForm.statusChanges, {
    initialValue: this.organizerForm.status,
  });
  isValid = computed(() => this.formStatus() === 'VALID');

  ngOnInit(): void {
    this.organizerService.getOrganizers().subscribe({
      next: (data) => this.organizers.set(data),
      error: () => this.errorMessage.set('Impossible de charger les organisateurs.'),
    });
  }

  toggleForm(): void {
    this.showForm.update((v) => !v);
    this.errorMessage.set('');
  }

  addOrganizer(): void {
    if (this.organizerForm.invalid) {
      return;
    }

    const formValue = this.organizerForm.getRawValue();
    this.organizerService
      .addOrganizer({
        name: formValue.name ?? '',
        email: formValue.email ?? '',
        university: formValue.university ?? '',
        picture: formValue.picture || '/images/organizers/amira-ben-youssef.svg',
      })
      .subscribe({
        next: (created) => {
          this.organizers.update((list) => [...list, created]);
          this.organizerForm.reset({
            name: '',
            email: '',
            university: '',
            picture: '/images/organizers/amira-ben-youssef.svg',
          });
          this.showForm.set(false);
          this.errorMessage.set('');
        },
        error: () => this.errorMessage.set("Erreur lors de l'ajout de l'organisateur."),
      });
  }

  deleteOrganizer(id: number): void {
    this.organizerService.deleteOrganizer(id).subscribe({
      next: () => {
        this.organizers.update((list) => list.filter((o) => o.id !== id));
      },
      error: () => this.errorMessage.set("Impossible de supprimer l'organisateur."),
    });
  }
}
