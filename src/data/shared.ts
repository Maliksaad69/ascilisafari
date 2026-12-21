import type { FaqItem, StepItem, TrustItem } from '../types/campaign';

export const WHATSAPP_NUMBER = '255767140150';
export const WHATSAPP_DISPLAY = '+255 767 140 150';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const TRUST_ITEMS: TrustItem[] = [
  {
    icon: '⌖',
    title: 'Local knowledge',
    subtitle: 'Based in Arusha, Tanzania',
  },
  {
    icon: '✧',
    title: 'Made around you',
    subtitle: 'Routes shaped around your plans',
  },
  {
    icon: '♡',
    title: 'Personal support',
    subtitle: 'From first enquiry to your trip',
  },
];

export const PLANNING_STEPS: StepItem[] = [
  {
    num: '01',
    title: 'Tell us your plans',
    desc: 'Share your dates, number of travellers, interests and approximate trip length.',
  },
  {
    num: '02',
    title: 'Receive your proposal',
    desc: 'We’ll discuss a suitable itinerary, accommodation options and a clear quotation.',
  },
  {
    num: '03',
    title: 'Confirm with confidence',
    desc: 'Review availability, inclusions, payment terms and the details before booking.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Can I book if I am travelling alone?',
    answer:
      'Our safari packages have a minimum of two travellers. If you are travelling alone, contact us to discuss whether a suitable group-joining option is available.',
  },
  {
    question: 'Can I combine a safari with Zanzibar?',
    answer:
      'Yes. You can ask us to plan a Tanzania wildlife safari with a Zanzibar beach extension, subject to your travel dates and itinerary.',
  },
  {
    question: 'Can you customise a safari?',
    answer:
      'Yes. Share your preferred destinations, dates, trip length and accommodation style so we can discuss a suitable plan.',
  },
  {
    question: 'Where do most northern Tanzania safaris start?',
    answer:
      'Many northern-circuit itineraries start in Arusha. Your arrival airport and transfer arrangements will be confirmed in your proposal.',
  },
  {
    question: 'Are the prices fixed?',
    answer:
      'The displayed prices are guide examples, not a confirmed quote. The final price depends on dates, group size, accommodation availability and inclusions.',
  },
];

export const INTEREST_OPTIONS: string[] = [
  'Tanzania wildlife safari',
  'Serengeti & Great Migration',
  'Kilimanjaro climbing',
  'Zanzibar holiday',
  'Safari + Zanzibar',
  'Help me choose',
];

export const TRAVELLER_OPTIONS: string[] = [
  '2 travellers',
  '3–4 travellers',
  '5–6 travellers',
  '7 or more travellers',
];
