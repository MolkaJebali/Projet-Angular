INSERT INTO organizer (name, email, picture, university) VALUES
  ('Amira Ben Youssef', 'amira.benyoussef@example.com', '/images/organizers/amira-ben-youssef.svg', 'Université de Tunis'),
  ('Yassine Trabelsi',  'yassine.trabelsi@example.com',  '/images/organizers/yassine-trabelsi.svg',  'Université de Sfax'),
  ('Sana Khelifi',      'sana.khelifi@example.com',      '/images/organizers/sana-khelifi.svg',      'Université de Carthage'),
  ('Mehdi Gharbi',      'mehdi.gharbi@example.com',      '/images/organizers/mehdi-gharbi.svg',      'ESPRIT');

INSERT INTO conference (title, description, conference_date, nbr_max, nbr_reservation, picture) VALUES
  ('Data Summit Tunisie',
   'Une journée dédiée au Big Data, à l''analytique et à l''intelligence artificielle avec des experts du secteur.',
   '2026-12-05', 150, 30, 'https://picsum.photos/seed/conf1/640/360'),
  ('Cloud & DevOps Day',
   'Ateliers pratiques sur Docker, Kubernetes et les pipelines CI/CD pour automatiser vos déploiements.',
   '2026-12-12', 60, 48, 'https://picsum.photos/seed/conf2/640/360'),
  ('AI & Innovation Forum',
   'Intelligence artificielle générative, éthique et cas d''usage concrets en entreprise.',
   '2027-01-16', 120, 35, 'https://picsum.photos/seed/conf3/640/360'),
  ('Cybersecurity Conference',
   'Menaces actuelles, bonnes pratiques et retours d''expérience de RSSI et d''experts en sécurité.',
   '2027-01-23', 100, 100, 'https://picsum.photos/seed/conf4/640/360'),
  ('E-Commerce Expo',
   'Stratégies de vente en ligne, marketing digital, SEO et analyse des données clients.',
   '2027-02-06', 220, 20, 'https://picsum.photos/seed/conf5/640/360'),
  ('Web & Mobile Meetup',
   'Angular, React et développement mobile : tendances, bonnes pratiques et démonstrations en direct.',
   '2027-02-20', 50, 45, 'https://picsum.photos/seed/conf6/640/360');

INSERT INTO conference_organizer (conference_id, organizer_id) VALUES
  (1, 1), (1, 2),
  (2, 3),
  (3, 1), (3, 3), (3, 4),
  (5, 2), (5, 4),
  (6, 1);
