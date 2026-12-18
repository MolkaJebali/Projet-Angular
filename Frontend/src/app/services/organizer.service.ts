import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Organizer } from '../models/organizer';

@Injectable({
  providedIn: 'root',
})
export class OrganizerService {
  private apiUrl = 'http://localhost:8080/api/organizers';
  private http = inject(HttpClient);

  getOrganizers(): Observable<Organizer[]> {
    return this.http.get<Organizer[]>(this.apiUrl);
  }

  getOrganizerById(id: number): Observable<Organizer> {
    return this.http.get<Organizer>(`${this.apiUrl}/${id}`);
  }

  addOrganizer(organizer: Partial<Organizer>): Observable<Organizer> {
    return this.http.post<Organizer>(this.apiUrl, organizer);
  }

  updateOrganizer(id: number, organizer: Partial<Organizer>): Observable<Organizer> {
    return this.http.put<Organizer>(`${this.apiUrl}/${id}`, organizer);
  }

  deleteOrganizer(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
