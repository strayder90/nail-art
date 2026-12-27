import type { IconName } from './icons';

// Everything about the studio in one place
export const studio = {
  name: 'Nail Studio',
  owner: 'Jovana Jovanović',
  phone: '+381692533783',
  phoneLabel: '+381 69 25 33 783',
  instagram: 'https://www.instagram.com/_.jovaannaa._',
  instagramLabel: '@_.jovaannaa._',
} as const;

export const bookingPath = '/zakazivanje/';

export const navigation = [
  { section: 'pocetna', label: 'Početna' },
  { section: 'usluge', label: 'Usluge' },
  { section: 'galerija', label: 'Galerija' },
  { section: 'o-meni', label: 'O meni' },
  { section: 'kontakt', label: 'Kontakt' },
] as const;

interface Service { id: string; name: string; text: string; icon: IconName }

export const services: readonly Service[] = [
  { id: 'klasicni-manikir', name: 'Klasični manikir', text: 'Besprekorno uredne nokte', icon: 'diamond' },
  { id: 'trajni-lak', name: 'Trajni lak', text: 'Savršen sjaj za duže vreme', icon: 'polish' },
  { id: 'gel-nokti', name: 'Gel nokti', text: 'Izdržljivost i beskonačna elegancija', icon: 'nail' },
  { id: 'nail-art', name: 'Nail art', text: 'Kreativnost bez granica', icon: 'brush' },
  { id: 'spa-manikir', name: 'Spa manikir', text: 'Relaksacija i nega', icon: 'lotus' },
  { id: 'pedikir', name: 'Pedikir', text: 'Lepota od glave do pete', icon: 'feet' },
];

export const strengths: readonly { text: string; icon: IconName }[] = [
  { text: 'Vrhunski kvalitet', icon: 'diamond' },
  { text: 'Individualni pristup', icon: 'heart' },
  { text: 'Higijena na prvom mestu', icon: 'star' },
  { text: 'Moderan dizajn', icon: 'crown' },
];

export const bookingSteps: readonly { title: string; text: string; icon: IconName }[] = [
  { title: 'Izaberi', text: 'Pronađi uslugu ili osmisli oblik, boju i stil svojih noktiju.', icon: 'polish' },
  { title: 'Pošalji zahtev', text: 'Upiši dan i deo dana koji ti odgovara i pošalji poruku preko WhatsApp-a.', icon: 'message' },
  { title: 'Dobij potvrdu', text: 'Kada ti potvrdimo termin, ostaje samo da dođeš i uživaš.', icon: 'heart' },
];

// The choices of the nail designer. The booking page shows the same names.
export const nailShapes = [
  { id: 'badem', name: 'Badem' },
  { id: 'balerina', name: 'Balerina' },
  { id: 'stileto', name: 'Stileto' },
  { id: 'kvadrat', name: 'Kvadrat' },
] as const;

// Colors and styles from Jovana's own work
export const nailColors = [
  { id: 'bordo', name: 'Bordo', value: '#650f22' },
  { id: 'roze', name: 'Nežno roze', value: '#f0b6bf' },
  { id: 'nude', name: 'Nude', value: '#dba99c' },
  { id: 'bela', name: 'Bela', value: '#f3f0f2' },
  { id: 'crna', name: 'Crna', value: '#17131b' },
  { id: 'braon', name: 'Braon', value: '#7d4b45' },
  { id: 'zelena', name: 'Tamnozelena', value: '#123a24' },
  { id: 'tirkizna', name: 'Tirkizna', value: '#128f98' },
] as const;

export const nailStyles = [
  { id: 'frenc', name: 'Frenč' },
  { id: 'jednobojni', name: 'Jednobojni' },
  { id: 'metalik', name: 'Metalik' },
  { id: 'sljokice', name: 'Šljokice' },
  { id: 'zlato', name: 'Zlatni listići' },
  { id: 'cirkoni', name: 'Cirkoni' },
  { id: 'zimski', name: 'Zimski motivi' },
] as const;
