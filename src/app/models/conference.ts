import { Organizer } from './organizer';

export class Conference {
  constructor(
    public readonly id: number,
    public readonly title: string,
    public readonly image: string,
    public readonly imageAlt: string,
    public readonly location: string,
    public readonly dateTime: string,
    public readonly dateLabel: string,
    public readonly description: string,
    public availableSeats: number,
    public readonly organizers: Organizer[],
  ) {}

  get placesLabel(): string {
    if (this.availableSeats === 0) {
      return 'Complet';
    }

    return this.availableSeats <= 12
      ? `Plus que ${this.availableSeats} places`
      : `${this.availableSeats} places disponibles`;
  }

  get placesClass(): string {
    if (this.availableSeats === 0) {
      return 'text-bg-danger';
    }

    return this.availableSeats <= 12 ? 'text-bg-warning' : 'text-bg-success';
  }

  get isFull(): boolean {
    return this.availableSeats === 0;
  }
}
