import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderToString } from 'react-dom/server';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { dateValue } from '../booking/booking';
import BookingForm from './BookingForm';

const open = vi.fn();
const sent = () => new URL(open.mock.calls[0]![0] as string).searchParams.get('text');
const submit = () => userEvent.click(screen.getByRole('button', { name: 'Pošalji preko WhatsApp-a' }));

async function fillIn() {
  await userEvent.type(screen.getByLabelText('Ime'), 'Mina');
  await userEvent.type(screen.getByLabelText('Datum'), dateValue(new Date()));
  await userEvent.click(screen.getByLabelText('Prepodne'));
}

describe('BookingForm', () => {
  beforeEach(() => {
    open.mockClear();
    vi.stubGlobal('open', open);
    window.history.replaceState(null, '', '/zakazivanje/?usluga=pedikir');
  });

  it('cannot be sent before the page is ready', () => {
    expect(renderToString(<BookingForm />)).toContain('<fieldset disabled=""');
  });

  it('opens WhatsApp with the request and offers the link again', async () => {
    render(<BookingForm />);
    await fillIn();
    await submit();
    expect(sent()).toContain('Ime: Mina\nUsluga: Pedikir');
    expect(screen.getByRole('status')).toHaveTextContent('Termin važi kada ti ga potvrdimo.');
    expect(screen.getByRole('link', { name: 'Otvori WhatsApp ponovo' })).toHaveAttribute('href', open.mock.calls[0]![0]);
  });

  it('removes the old link once the request changes', async () => {
    render(<BookingForm />);
    await fillIn();
    await submit();
    await userEvent.selectOptions(screen.getByLabelText('Usluga'), 'Trajni lak');
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  it('explains what is missing and goes to the first problem', async () => {
    render(<BookingForm />);
    await submit();
    expect(open).not.toHaveBeenCalled();
    expect(screen.getByLabelText('Ime')).toHaveFocus();
    expect(screen.getByLabelText('Ime')).toHaveAccessibleDescription('Upiši svoje ime.');
    expect(screen.getByLabelText('Datum')).toHaveAccessibleDescription('Izaberi datum.');
    expect(screen.getByRole('radiogroup')).toHaveAccessibleDescription('Izaberi deo dana.');
  });

  it('sends the look from the nail designer unless it is removed', async () => {
    window.history.replaceState(null, '', '/zakazivanje/?usluga=nail-art&oblik=kvadrat&boja=crna&stil=zlato');
    render(<BookingForm />);
    await fillIn();
    await submit();
    expect(sent()).toContain('Izgled noktiju: Kvadrat, crna boja, stil: zlatni listići');

    open.mockClear();
    await userEvent.click(screen.getByRole('button', { name: 'Ukloni' }));
    await submit();
    expect(sent()).not.toContain('Izgled noktiju');
    expect(sent()).toContain('Ime: Mina');
  });

  it('closes back to the previous page only when that was this site', async () => {
    const back = vi.spyOn(window.history, 'back').mockImplementation(() => {});
    const referrer = vi.spyOn(document, 'referrer', 'get').mockReturnValue('https://www.instagram.com/');
    render(<BookingForm />);
    const close = screen.getByRole('link', { name: 'Otkaži i zatvori' });
    expect(close).toHaveAttribute('href', '/');
    close.addEventListener('click', event => event.preventDefault());
    await userEvent.click(close);
    expect(back).not.toHaveBeenCalled();

    referrer.mockReturnValue(`${window.location.origin}/galerija/`);
    await userEvent.click(close);
    expect(back).toHaveBeenCalledOnce();
  });
});
