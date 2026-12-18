import { Organizer } from './organizer';

export class Conference {
  id!: number;
  title!: string;
  description!: string;
  date!: string;
  nbrMax!: number;
  nbrReservation!: number;
  picture!: string;
  organizers!: Organizer[];
}
