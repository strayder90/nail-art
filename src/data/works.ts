import burgundy from '../assets/photos/bordo-masna.webp';
import blackGold from '../assets/photos/crni-zlatni.webp';
import whiteFrench from '../assets/photos/french-beli.webp';
import glitterFrench from '../assets/photos/french-sljokice.webp';
import reindeer from '../assets/photos/irvas-braon.webp';
import festive from '../assets/photos/novogodisnji.webp';
import crystals from '../assets/photos/roze-cirkoni.webp';
import turquoise from '../assets/photos/tirkizni-french.webp';

// Jovana's own work. The gallery page shows everything, the home page the first five.
// "focus" is the part of the photo that stays visible in the square preview.
export const works = [
  { photo: burgundy, focus: '50% 40%', alt: 'Balerina nokti sa bordo frenčom, pahuljom i mašnom' },
  { photo: glitterFrench, focus: '50% 30%', alt: 'Beli frenč sa svetlucavim šljokicama' },
  { photo: blackGold, focus: '60% 100%', alt: 'Crni badem nokti sa zlatnim listićima' },
  { photo: crystals, focus: '45% 50%', alt: 'Nežno roze stileto nokti sa cirkonima' },
  { photo: turquoise, focus: '50% 90%', alt: 'Kratki mlečno beli nokti sa tirkiznim frenčom' },
  { photo: whiteFrench, focus: '50% 50%', alt: 'Klasičan beli frenč' },
  { photo: reindeer, focus: '46% 50%', alt: 'Zimski nokti sa irvasima, pahuljama i braon frenčom' },
  { photo: festive, focus: '50% 0%', alt: 'Novogodišnji stileto nokti sa prugama, pahuljom i crtežom' },
];
