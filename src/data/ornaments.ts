import type { Poem } from './types';

export const CUSTOM_POEM_ORNAMENTS = new Set<string>([
  'lobscurite-est-rentre',
  'jaime-le-soleil',
  'imagine',
  'j-aide-la-chance',
  'miracle',
  'linstant-present',
  'la-flamme',
  'coquelicot-fragile',
  'porte-secrete',
  'tel-un-volcan',
  'langage-allie',
  'nuit-vers-jour',
  'les-declics',
  'effet-papillon',
  'jexiste-slam',
  'les-mots-slam',
  'poesie-magique',
  'petit-bonhomme',
  'trop-cest-trop',
  'kaleidoscope',
  'petites-fulgurances',
  'je-suis-vague',
  'entre-deux-portes',
  'une-danse-figee',
  'les-yeux',
]);

export function normalizeText(str: string): string {
  return (str || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function getPoemOrnamentKey(poem: Pick<Poem, 'id' | 'title' | 'subtitle' | 'theme'>): string {
  if (CUSTOM_POEM_ORNAMENTS.has(poem.id)) {
    return poem.id;
  }
  const haystack = normalizeText(`${poem.id} ${poem.title} ${poem.subtitle || ''}`);
  if (/(flamme|lumiere|soleil|envol|etincelle|bougie|chance)/.test(haystack)) {
    return 'lumiere';
  }
  if (poem.theme === 'voix') return 'voix';
  if (poem.theme === 'brume') return 'brume';
  return 'resilience';
}
