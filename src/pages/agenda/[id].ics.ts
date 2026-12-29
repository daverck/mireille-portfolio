import type { APIRoute, GetStaticPaths } from 'astro';
import { UPCOMING_EVENTS } from '../../data/events';
import type { UpcomingEvent } from '../../data/types';

export const getStaticPaths: GetStaticPaths = () => {
  return UPCOMING_EVENTS.map((event) => ({
    params: { id: event.id },
    props: { event },
  }));
};

function escapeIcs(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

/**
 * Convertit une date ISO locale (ex. "2027-01-20T18:00:00+01:00")
 * au format iCalendar local Europe/Brussels ("20270120T180000").
 */
function isoToIcsLocal(iso: string): string {
  const match = iso.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/);
  if (!match) return '20270101T180000';
  const [, y, m, d, hh, mm, ss] = match;
  return `${y}${m}${d}T${hh}${mm}${ss}`;
}

export const GET: APIRoute = ({ props }) => {
  const event = props.event as UpcomingEvent;
  const fullTitle = event.subtitle ? `${event.title} — ${event.subtitle}` : event.title;
  const descriptionParts = [
    event.summary,
    event.highlight,
    event.contactEmail ? `Contact : ${event.contactEmail}` : '',
    event.url ? `Infos : ${event.url}` : '',
  ].filter(Boolean);

  const nowStamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Mireille Serck - Mine de rien//Portfolio//FR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VTIMEZONE',
    'TZID:Europe/Brussels',
    'BEGIN:STANDARD',
    'DTSTART:19701025T030000',
    'RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU',
    'TZOFFSETFROM:+0200',
    'TZOFFSETTO:+0100',
    'TZNAME:CET',
    'END:STANDARD',
    'BEGIN:DAYLIGHT',
    'DTSTART:19700329T020000',
    'RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU',
    'TZOFFSETFROM:+0100',
    'TZOFFSETTO:+0200',
    'TZNAME:CEST',
    'END:DAYLIGHT',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    `UID:${event.id}@mireille-serck-portfolio`,
    `DTSTAMP:${nowStamp}`,
    `DTSTART;TZID=Europe/Brussels:${isoToIcsLocal(event.startIso)}`,
    `DTEND;TZID=Europe/Brussels:${isoToIcsLocal(event.endIso)}`,
    `SUMMARY:${escapeIcs(`${fullTitle} (avec Mireille Serck)`)}`,
    `LOCATION:${escapeIcs(event.place)}`,
    `DESCRIPTION:${escapeIcs(descriptionParts.join('\n\n'))}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');

  return new Response(ics, {
    headers: {
      'Content-Type': 'text/calendar; charset=utf-8',
      'Content-Disposition': `attachment; filename="${event.id}.ics"`,
    },
  });
};
