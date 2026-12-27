import { type MouseEvent, type SyntheticEvent, useState, useSyncExternalStore } from 'react';
import { type BookingErrors, dateValue, dayParts, readChoices, validate, whatsappLink } from '../booking/booking';
import { services } from '../data/studio';
import './booking-form.css';

const never = () => () => {};

/** Returns to the place on the site the visitor came from. Otherwise the link opens the home page. */
function close(event: MouseEvent) {
  if (!document.referrer.startsWith(`${window.location.origin}/`)) return;
  event.preventDefault();
  window.history.back();
}

export default function BookingForm() {
  // The page is built ahead of time, so the address and the date are only known in the browser.
  const search = useSyncExternalStore(never, () => window.location.search, () => null);
  const ready = search !== null;
  const choices = readChoices(search ?? '');
  const [errors, setErrors] = useState<BookingErrors>({});
  const [withLook, setWithLook] = useState(true);
  const [link, setLink] = useState('');
  const look = withLook ? choices.look : '';

  function send(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) ?? '');
    const booking = { name: value('name'), service: value('service'), date: value('date'), dayPart: value('dayPart'), note: value('note'), look };
    const found = validate(booking, dateValue(new Date()));
    setErrors(found);
    const [first] = Object.keys(found);
    if (first) {
      setLink('');
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const url = whatsappLink(booking);
    setLink(url);
    window.open(url, '_blank', 'noopener');
  }

  const describe = (name: keyof BookingErrors) => ({ name, id: name, 'aria-invalid': Boolean(errors[name]), 'aria-describedby': `${name}-error` });
  const error = (name: keyof BookingErrors) => <small id={`${name}-error`}>{errors[name]}</small>;

  return (
    <form className="booking card" noValidate onSubmit={send} onChange={() => setLink('')}>
      <a className="round close" href="/" onClick={close} aria-label="Otkaži i zatvori">
        <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
      </a>
      {/* Nothing can be sent before the page is ready, so no personal data ends up in the address. */}
      <fieldset disabled={!ready} key={search}>
        {look && (
          <p className="look">
            <span>Tvoj izgled: <b>{look}</b></span>
            <button type="button" onClick={() => setWithLook(false)}>Ukloni</button>
          </p>
        )}
        <div>
          <label htmlFor="name">Ime</label>
          <input autoComplete="given-name" {...describe('name')} />
          {error('name')}
        </div>
        <div>
          <label htmlFor="service">Usluga</label>
          <select defaultValue={choices.service} {...describe('service')}>
            <option value="" disabled>Izaberi uslugu</option>
            {services.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
          </select>
          {error('service')}
        </div>
        <div>
          <label htmlFor="date">Datum</label>
          <input type="date" min={ready ? dateValue(new Date()) : undefined} {...describe('date')} />
          {error('date')}
        </div>
        <div role="radiogroup" aria-labelledby="dayPart-label" aria-describedby="dayPart-error">
          <span id="dayPart-label">Deo dana</span>
          <div className="parts">
            {dayParts.map(part => <label key={part}><input type="radio" name="dayPart" value={part} />{part}</label>)}
          </div>
          {error('dayPart')}
        </div>
        <label className="wide">Napomena (nije obavezno)<textarea name="note" rows={3} maxLength={500} /></label>
        <button className="button wide">Pošalji preko WhatsApp-a</button>
      </fieldset>
      <p role="status">
        {link && <>Poruka je spremna u WhatsApp-u, samo je pošalji. Termin važi kada ti ga potvrdimo. <a href={link} target="_blank" rel="noopener">Otvori WhatsApp ponovo</a></>}
      </p>
    </form>
  );
}
