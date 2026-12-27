import { describe, expect, it } from 'vitest';
import { type Booking, dateValue, readChoices, validate, whatsappLink } from './booking';

const booking: Booking = { name: ' Mina ', service: 'gel-nokti', date: '2027-01-15', dayPart: 'Popodne', note: '', look: '' };
const message = (request: Booking) => new URL(whatsappLink(request)).searchParams.get('text');

describe('dateValue', () => {
  it('uses the visitor\'s own day, also shortly after midnight', () => {
    expect(dateValue(new Date(2027, 0, 5, 0, 10))).toBe('2027-01-05');
  });
});

describe('readChoices', () => {
  it('takes over the service and the look from the home page', () => {
    expect(readChoices('?usluga=nail-art&oblik=badem&boja=roze&stil=zlato')).toEqual({
      service: 'nail-art', look: 'Badem, nežno roze boja, stil: zlatni listići',
    });
  });

  it('ignores unknown and incomplete choices', () => {
    expect(readChoices('?usluga=nesto&oblik=badem&boja=ljubicasta&stil=frenc')).toEqual({ service: '', look: '' });
  });
});

describe('validate', () => {
  it('accepts a complete request, also for today', () => {
    expect(validate(booking, '2027-01-15')).toEqual({});
  });

  it('names every missing field', () => {
    expect(validate({ ...booking, name: ' ', service: '', date: '', dayPart: '' }, '2027-01-15')).toEqual({
      name: 'Upiši svoje ime.', service: 'Izaberi uslugu.', date: 'Izaberi datum.', dayPart: 'Izaberi deo dana.',
    });
  });

  it('refuses a day that has passed', () => {
    expect(validate(booking, '2027-01-16')).toEqual({ date: 'Izaberi današnji ili neki naredni dan.' });
  });
});

describe('whatsappLink', () => {
  it('writes the request to the studio in Serbian', () => {
    expect(whatsappLink(booking)).toMatch(/^https:\/\/wa\.me\/381692533783\?text=/);
    expect(message(booking)).toBe([
      'Zdravo! Želim da zakažem termin.', 'Ime: Mina', 'Usluga: Gel nokti', 'Datum: petak, 15. januar 2027.', 'Vreme: popodne',
    ].join('\n'));
  });

  it('adds the look and the note, and keeps special characters', () => {
    expect(message({ ...booking, look: 'Badem, bordo boja', note: 'Kratki & jednostavni #1' }))
      .toMatch(/\nIzgled noktiju: Badem, bordo boja\nNapomena: Kratki & jednostavni #1$/);
  });
});
