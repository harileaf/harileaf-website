/**
 * The five partners of HariLeaf Agri Tech LLP (owner, 14 and 15 Dec 2026).
 * No photos (owner). No phone numbers, emails or home addresses: the company's own
 * contact details are the only ones on the site. A LinkedIn link only where the owner gave one.
 * Sujal Chauhan: B.Voc in Natural Farming, no Masters (owner, 19 Dec 2026).
 */
export interface Partner {
  name: string;
  line: string;
  points: string[];
  linkedin?: string;
}

export const PARTNERS: readonly Partner[] = [
  {
    name: 'Ankur Parikh',
    line: 'Co-founder of Trade Vectors, a software and consulting firm for traders and investors.',
    points: [
      'MS in Computer Science, University of Massachusetts Lowell, USA',
      'Natural farming course (the Save method), Bhaskar Save Natural Farming Training Centre, Deheri, Valsad, Gujarat, April 2026',
    ],
    linkedin: 'https://www.linkedin.com/in/ankurparikh11/',
  },
  {
    name: 'Kashyap Thakkar',
    line: "Co-founder of Trade Vectors. Builds the firm's trading software and runs its cloud systems.",
    points: ['Bachelor’s in Information Technology, University of Mumbai'],
    linkedin: 'https://www.linkedin.com/in/kashyapthakkar/',
  },
  {
    name: 'Nishit Shah',
    line: 'Software and mobile app developer and project manager, with more than 14 years of experience.',
    points: ['Masters in Computer Science, The University of Texas at Arlington, USA'],
  },
  {
    name: 'Saubhagyachand Shah',
    line: 'IT consultant, with more than 14 years of experience.',
    points: ['M.Sc. in Information Technology, University of Mumbai'],
  },
  {
    name: 'Sujal Chauhan',
    line: 'Agronomist from Sankrola, Junagadh district, Gujarat.',
    points: [
      'Bachelor of Vocation (B.Voc) in Natural Farming, Lokbharati University for Rural Innovation, Sanosara, Gujarat',
      'Has worked as farm manager at three farms, in charge of daily farm work and keeping costs down',
    ],
    linkedin: 'https://www.linkedin.com/in/sujal-chauhan-3201b2315/',
  },
];

export const PARTNERS_STORY =
  'For seven years, the partners have gone to Ganpatipule, Ratnagiri, every mango season for Konkan mangoes such as Alphonso and Paayri. Those trips took us to orchards, farms and trekking trails, and they changed what we wanted from our food. We wanted to know who grew it, and how. In the end we started growing it ourselves.';

export const PARTNERS_BELIEFS: readonly string[] = [
  'Food should be grown slowly, without synthetic pesticides or fertilisers.',
  'Grain should keep what nature put in it. Our rice is unpolished, so it keeps its bran, the layer that carries fibre and minerals.',
  'Your money should pay for food, not for polish, added flavours or fillers.',
  'We sell only what we eat at home.',
];
