import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render conferences and organizers from backend API', async () => {
    const fixture = TestBed.createComponent(App);
    const httpMock = TestBed.inject(HttpTestingController);

    await TestBed.inject(Router).navigateByUrl('/home');
    fixture.detectChanges();

    httpMock.expectOne('http://localhost:8080/api/conferences').flush([
      {
        id: 1,
        title: 'Data Summit Tunisie',
        description: 'Big Data et IA',
        date: '2026-12-05',
        nbrMax: 150,
        nbrReservation: 30,
        picture: 'https://picsum.photos/seed/conf1/640/360',
        organizers: [
          {
            id: 1,
            name: 'Amira Ben Youssef',
            email: 'amira.benyoussef@example.com',
            picture: '/images/organizers/amira-ben-youssef.svg',
            university: 'Université de Tunis',
          },
        ],
      },
      {
        id: 4,
        title: 'Cybersecurity Conference',
        description: 'Sécurité informatique',
        date: '2027-01-23',
        nbrMax: 100,
        nbrReservation: 100,
        picture: 'https://picsum.photos/seed/conf4/640/360',
        organizers: [],
      },
    ]);

    httpMock.expectOne('http://localhost:8080/api/organizers').flush([
      {
        id: 1,
        name: 'Amira Ben Youssef',
        email: 'amira.benyoussef@example.com',
        picture: '/images/organizers/amira-ben-youssef.svg',
        university: 'Université de Tunis',
      },
    ]);

    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Les conférences à ne pas manquer');
    expect(compiled.querySelector('.organizers-section h2')?.textContent).toContain('Organisateurs (1)');
    expect(compiled.textContent).toContain('Amira Ben Youssef');
    expect(compiled.textContent).toContain('Aucun organisateur');
    httpMock.verify();
  });
});
