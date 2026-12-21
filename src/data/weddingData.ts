export interface CouplePhoto {
  id: string;
  webp: string;
  jpg: string;
  alt: string;
  caption: string;
  aspectClass?: string;
}

export const WEDDING_DATA = {
  couple: {
    bride: 'ALFIYA',
    brideTitle: 'Alfiya',
    groom: 'SHEREEF',
    groomTitle: 'Shereef',
    tagline: 'Together begins forever',
    greeting: 'Bismillahir Rahmanir Raheem',
    openingSubtitle: 'Together with their families',
    dateDisplay: '17 January 2027',
    nikahTargetIso: '2027-01-17T11:00:00+05:30',
  },
  invitationCard: {
    arabicGreeting: 'السَّلَامُ عَلَيْكُمْ',
    bismillahTranslation:
      'In the name of Allah, The Most Gracious and the Most Merciful',
    hosts: 'Mr Asharaf & Mrs Sheeja Asharaf',
    hostsAddress: 'Pandoly (H), P.O Kaipamangalam, Kalamuri',
    hostsPhone: '8129126070',
    inviteLine:
      'Cordially invite your esteemed presence with family on the auspicious occasion of the wedding of their daughter',
    brideName: 'ALFIYA',
    connector: 'with',
    groomName: 'SHEREEF',
    groomParents: 'S/o. Mr. Abdul Majeed & Mrs. Laila Abdul Majeed',
    groomAddress: 'Shereef Manzil, Vanditharavalam P.O, Palakkad',
    bestWishes: 'Best Wishes: Alfan, Shahil, Afjitha and Relatives',
  },
  nikah: {
    event: 'NIKAH',
    date: 'Sunday, 17 January 2027',
    hijriDate: '1448 Shaban 09',
    time: '11:00 AM',
    venueName: 'Paradise International Convention Centre',
    venueLocation: 'Koorikuzhi, Thrissur',
    lunchNote: 'Lunch: Paradise International Convention Centre, Koorikuzhi.',
    mapsUrl: 'https://maps.app.goo.gl/jVUFNhLMCDyQB9ed8?g_st=iw',
  },
  reception: {
    event: 'WEDDING RECEPTION',
    date: 'Monday, 18 January 2027',
    venueName: 'AS Auditorium',
    venueLocation: 'Vandithalavam, Palakkad',
    mapsUrl: 'https://maps.app.goo.gl/mnCJT9F8d5vb9a438?g_st=aw',
  },
  closing: {
    headline: 'Two hearts, one beautiful journey.',
    message:
      'We would be delighted to have your blessings and presence as we begin this new chapter of our lives.',
    signOff: 'With love,',
    names: 'ALFIYA & SHEREEF',
  },
  photos: {
    hero: {
      id: 'forest-walk',
      webp: '/images/couple-forest-walk.webp',
      jpg: '/images/couple-forest-walk.jpg',
      alt: 'Alfiya and Shereef walking hand in hand amidst lush forest greenery',
      caption: 'Hand in Hand',
    },
    closing: {
      id: 'beach-horizon',
      webp: '/images/couple-beach-horizon.webp',
      jpg: '/images/couple-beach-horizon.jpg',
      alt: 'Alfiya and Shereef standing together on the shoreline gazing toward the ocean',
      caption: 'By the Sea',
    },
    gallery: [
      {
        id: 'forest-walk',
        webp: '/images/couple-forest-walk.webp',
        jpg: '/images/couple-forest-walk.jpg',
        alt: 'Alfiya and Shereef walking hand in hand through sunlit woodland',
        caption: '01',
      },
      {
        id: 'beach-horizon',
        webp: '/images/couple-beach-horizon.webp',
        jpg: '/images/couple-beach-horizon.jpg',
        alt: 'Alfiya and Shereef walking along the golden shore by the ocean',
        caption: '02',
      },
    ] as CouplePhoto[],
  },
} as const;
