import { nailColors, nailShapes, nailStyles, services, studio } from '../data/studio';

export const dayParts = ['Prepodne', 'Popodne', 'Predveče'] as const;

export interface Booking {
  name: string;
  service: string;
  /** Year, month and day, as a date field gives it: 2027-01-15 */
  date: string;
  dayPart: string;
  note: string;
  look: string;
}

export type BookingErrors = Partial<Record<'name' | 'service' | 'date' | 'dayPart', string>>;

/** The day on the visitor's own clock, written like the value of a date field. */
export function dateValue(day: Date) {
  const two = (value: number) => String(value).padStart(2, '0');
  return `${day.getFullYear()}-${two(day.getMonth() + 1)}-${two(day.getDate())}`;
}

/** What the visitor already chose on the home page. Unknown values in the address are ignored. */
export function readChoices(search: string) {
  const query = new URLSearchParams(search);
  const find = <T extends { id: string }>(options: readonly T[], key: string) => options.find(({ id }) => id === query.get(key));
  const shape = find(nailShapes, 'oblik');
  const color = find(nailColors, 'boja');
  const style = find(nailStyles, 'stil');
  return {
    service: find(services, 'usluga')?.id ?? '',
    look: shape && color && style ? `${shape.name}, ${color.name.toLowerCase()} boja, stil: ${style.name.toLowerCase()}` : '',
  };
}

export function validate(booking: Booking, today: string): BookingErrors {
  const errors: BookingErrors = {};
  if (booking.name.trim().length < 2) errors.name = 'Upiši svoje ime.';
  if (!services.some(({ id }) => id === booking.service)) errors.service = 'Izaberi uslugu.';
  if (!booking.date) errors.date = 'Izaberi datum.';
  else if (booking.date < today) errors.date = 'Izaberi današnji ili neki naredni dan.';
  if (!booking.dayPart) errors.dayPart = 'Izaberi deo dana.';
  return errors;
}

/** A WhatsApp chat with the studio, with the request already written. The visitor still sends it. */
export function whatsappLink(booking: Booking) {
  const day = new Date(`${booking.date}T12:00`).toLocaleDateString('sr-Latn-RS', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const lines = [
    'Zdravo! Želim da zakažem termin.',
    `Ime: ${booking.name.trim()}`,
    `Usluga: ${services.find(({ id }) => id === booking.service)?.name}`,
    `Datum: ${day}`,
    `Vreme: ${booking.dayPart.toLowerCase()}`,
    booking.look && `Izgled noktiju: ${booking.look}`,
    booking.note.trim() && `Napomena: ${booking.note.trim()}`,
  ];
  return `https://wa.me/${studio.phone.slice(1)}?text=${encodeURIComponent(lines.filter(Boolean).join('\n'))}`;
}
