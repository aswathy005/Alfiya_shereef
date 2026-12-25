export const NIKAH_GOOGLE_CALENDAR_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  '&text=' +
  encodeURIComponent('Nikah of Alfiya & Shereef') +
  '&dates=20270117T053000Z/20270117T093000Z' +
  '&location=' +
  encodeURIComponent(
    'Paradise International Convention Centre, Koorikuzhi, Thrissur'
  ) +
  '&details=' +
  encodeURIComponent(
    'Nikah at 11:00 AM (1448 Shaban 09) followed by Lunch at Paradise International Convention Centre, Koorikuzhi, Thrissur.'
  );

// 11:00 AM – 3:00 PM IST (UTC+05:30) = 05:30Z – 09:30Z on 18 January 2027.
export const RECEPTION_GOOGLE_CALENDAR_URL =
  'https://calendar.google.com/calendar/render?action=TEMPLATE' +
  '&text=' +
  encodeURIComponent('Wedding Reception of Alfiya & Shereef') +
  '&dates=20270118T053000Z/20270118T093000Z' +
  '&location=' +
  encodeURIComponent('AS Auditorium, Vandithalavam, Palakkad') +
  '&details=' +
  encodeURIComponent(
    'Wedding Reception of Alfiya & Shereef from 11:00 AM to 3:00 PM at AS Auditorium, Vandithalavam, Palakkad.'
  );

export function downloadWeddingIcs() {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Alfiya & Shereef//Nikah & Reception//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:alfiya-shereef-nikah-2027@wedding',
    'DTSTAMP:20261225T000000Z',
    'DTSTART:20270117T053000Z',
    'DTEND:20270117T093000Z',
    'SUMMARY:Nikah of Alfiya & Shereef',
    'LOCATION:Paradise International Convention Centre, Koorikuzhi, Thrissur',
    'DESCRIPTION:Nikah at 11:00 AM (1448 Shaban 09) followed by Lunch at Paradise International Convention Centre, Koorikuzhi, Thrissur.',
    'END:VEVENT',
    'BEGIN:VEVENT',
    'UID:alfiya-shereef-reception-2027@wedding',
    'DTSTAMP:20261225T000000Z',
    'DTSTART:20270118T053000Z',
    'DTEND:20270118T093000Z',
    'SUMMARY:Wedding Reception of Alfiya & Shereef',
    'LOCATION:AS Auditorium, Vandithalavam, Palakkad',
    'DESCRIPTION:Wedding Reception of Alfiya & Shereef from 11:00 AM to 3:00 PM at AS Auditorium, Vandithalavam, Palakkad.',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Alfiya-Shereef-Nikah-Reception.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
