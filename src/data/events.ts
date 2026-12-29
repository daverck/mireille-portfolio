import type { UpcomingEvent } from './types';

/**
 * Prochains rendez-vous de Mireille Serck (« Mine de rien »).
 *
 * Pour ajouter une nouvelle date (ex. la rencontre Peau Aime du mois suivant) :
 * 1. Copiez-collez un objet ci-dessous et modifiez `id`, `dateLabel`, `startIso`, `endIso` et `highlight`.
 * 2. Lancez `npm run build` : la carte s'affiche automatiquement sur le site,
 *    le fichier agenda (.ics) est généré tout seul dans `/agenda/<id>.ics`,
 *    et la carte disparaît automatiquement une fois `endIso` dépassée !
 */
export const UPCOMING_EVENTS: UpcomingEvent[] = [
  {
    id: 'rencontres-peau-aime-2027-01-20',
    badge: 'Prochain rendez-vous · Gratuit',
    dateLabel: 'Mercredi 20 janvier 2027 · 18h – 20h',
    startIso: '2027-01-20T18:00:00+01:00',
    endIso: '2027-01-20T20:00:00+01:00',
    title: 'Les rencontres « Peau Aime »',
    subtitle: 'La Mutante',
    summary:
      'Un mercredi par mois, une soirée ouverte pour partager les mots qui nous bouleversent, nous émeuvent et nous animent.',
    highlight:
      'Thème de janvier : le rêve — venez avec un ou plusieurs textes / poèmes à partager ou simplement écouter.',
    place: 'Chez Denise — Ruche citoyenne, Grand’Place 23, 1435 Mont-Saint-Guibert',
    contactEmail: 'serckmireille@gmail.com',
  },
];
