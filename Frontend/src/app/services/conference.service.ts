import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Conference } from '../models/conference';

@Injectable({
  providedIn: 'root',
})
export class ConferenceService {
  private apiUrl = 'http://localhost:8080/api/conferences';
  private http = inject(HttpClient);

  getConferences(title?: string): Observable<Conference[]> {
    const params = title ? { params: { title } } : {};
    return this.http.get<Conference[]>(this.apiUrl, params);
  }

  getConferenceById(id: number): Observable<Conference> {
    return this.http.get<Conference>(`${this.apiUrl}/${id}`);
  }

  addConference(conference: Partial<Conference>): Observable<Conference> {
    return this.http.post<Conference>(this.apiUrl, conference);
  }

  updateConference(id: number, conference: Partial<Conference>): Observable<Conference> {
    return this.http.put<Conference>(`${this.apiUrl}/${id}`, conference);
  }

  deleteConference(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  reserveSeat(id: number): Observable<Conference> {
    return this.http.post<Conference>(`${this.apiUrl}/${id}/reservations`, {});
  }
}
