// Un rappel pour le calendrier du téléphone. L'appli ne peut pas sonner quand elle est fermée : le calendrier, si.
const t = s => String(s).replace(/\\/g, '\\\\').replace(/[,;]/g, m => '\\' + m).replace(/\s*\n\s*/g, ' ');
// j : AAAA-MM-JJ ; h : HH:MM, ou vide pour toute la journée ; regle : RRULE ; alarmes : liste de TRIGGER
export function evenement({ id, j, h = '', min = 30, titre, dit = '', lieu = '', regle = '', alarmes = ['PT0M'] }) {
  const J = j.replace(/-/g, ''); return ['BEGIN:VEVENT', `UID:${id}@ravigo`, `DTSTAMP:${J}T000000Z`, h ? `DTSTART:${J}T${h.replace(':', '')}00` : `DTSTART;VALUE=DATE:${J}`, ...(h ? [`DURATION:PT${min}M`] : []), ...(regle ? [`RRULE:${regle}`] : []), `SUMMARY:${t(titre)}`, ...(dit ? [`DESCRIPTION:${t(dit)}`] : []), ...(lieu ? [`LOCATION:${t(lieu)}`] : []), ...alarmes.flatMap(a => ['BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${t(titre)}`, `TRIGGER:${a}`, 'END:VALARM']), 'END:VEVENT'];
}
export const fichierIcs = L => new Blob([['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Ravigo//Sante//FR', ...L.flatMap(evenement), 'END:VCALENDAR', ''].join('\r\n')], { type: 'text/calendar' });
