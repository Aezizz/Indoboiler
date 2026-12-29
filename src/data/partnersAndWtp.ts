import type { AuthorizedAgent, FeaturedProduct, WtpItem } from '../types/indoboiler';

export const AUTHORIZED_AGENTS: AuthorizedAgent[] = [
  {
    id: 'agent-samson',
    principal: 'Samson Co. Ltd',
    country: 'Japan',
    focus: 'Once-through & compact steam boiler systems',
  },
  {
    id: 'agent-soil-enviro',
    principal: 'Soil & Enviro',
    country: 'India',
    focus: 'ESP & Bag Filter air pollution control',
  },
  {
    id: 'agent-oilon',
    principal: 'Oilon Burner',
    country: 'Finland',
    focus: 'Industrial low-NOx gas, oil & dual-fuel burners',
  },
];

export const SECTORS_SERVED = [
  'Industrial',
  'Marine',
  'Mining',
  'Power Plant',
];

export const FEATURED_PRODUCT: FeaturedProduct = {
  id: 'prod-samsolution-se',
  name: 'Samsolution Boiler System SE Series',
  capacity: '2,000–3,000 kg/h',
  fuel: 'Gas-fired',
  highlights: [
    'Compact footprint for industrial steam rooms',
    'High thermal efficiency & fast steam startup',
    'Backed by Samson Co. Ltd (Japan) engineering',
  ],
  imageSlot: '/images/products/samsolution-se.jpg',
};

export const WTP_ITEMS: WtpItem[] = [
  {
    id: 'wtp-conv',
    title: 'Conventional WTP & DAF',
    description: 'Clarifier, coagulation/flocculation, dan Dissolved Air Flotation.',
  },
  {
    id: 'wtp-ro',
    title: 'SWRO & BWRO Systems',
    description: 'Sea Water & Brackish Water Reverse Osmosis untuk air proses & boiler.',
  },
  {
    id: 'wtp-filtration',
    title: 'Multi-Media & Membrane Filtration',
    description: 'Sand/carbon filter, ultrafiltration (UF), dan cartridge polishing.',
  },
  {
    id: 'wtp-ion-edi',
    title: 'Ion Exchange & EDI',
    description: 'Water softener, demineralizer, dan Electrodeionization (EDI).',
  },
  {
    id: 'wtp-portable',
    title: 'Portable / Containerized WTP',
    description: 'Unit WTP mobile dalam kontainer siap operasi di site terpencil.',
  },
  {
    id: 'wtp-chemicals',
    title: 'Chemical Injection, Parts & Chemicals',
    description: 'Dosing system, resin, membran, serta bahan kimia pengolahan air boiler.',
  },
];
