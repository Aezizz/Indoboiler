import type { VerificationMeta } from '../types/indoboiler';

export type ClientSector =
  | 'oil-gas'
  | 'fmcg'
  | 'chemical'
  | 'automotive'
  | 'infrastructure'
  | 'other';

export interface ClientLogo extends VerificationMeta {
  id: string;
  name: string;
  sector: ClientSector;
  imageSlot: string;
}

export const CLIENTS_COLLAGE_SLOT = '/images/field/indoboiler-clients-collage.jpg';

const VERIFY_NOTE = '[VERIFY 2026] — confirm current client/partner relationship';

export const CLIENTS_DATA: ClientLogo[] = [
  {
    id: 'cl-pertamina',
    name: 'Pertamina',
    sector: 'oil-gas',
    imageSlot: '/images/clients/pertamina.png',
    needsVerification: true,
    verificationNote: VERIFY_NOTE,
  },
  {
    id: 'cl-indonesiapower',
    name: 'Indonesia Power',
    sector: 'infrastructure',
    imageSlot: '/images/clients/indonesia-power.png',
    needsVerification: true,
    verificationNote: VERIFY_NOTE,
  },
  {
    id: 'cl-pp',
    name: 'PP',
    sector: 'infrastructure',
    imageSlot: '/images/clients/pp.png',
    needsVerification: true,
    verificationNote: VERIFY_NOTE,
  },
  {
    id: 'cl-unilever',
    name: 'Unilever',
    sector: 'fmcg',
    imageSlot: '/images/clients/unilever.png',
    needsVerification: true,
    verificationNote: VERIFY_NOTE,
  },
  {
    id: 'cl-indofood',
    name: 'Indofood',
    sector: 'fmcg',
    imageSlot: '/images/clients/indofood.png',
    needsVerification: true,
    verificationNote: VERIFY_NOTE,
  },
  {
    id: 'cl-mayora',
    name: 'Mayora',
    sector: 'fmcg',
    imageSlot: '/images/clients/mayora.png',
    needsVerification: true,
    verificationNote: VERIFY_NOTE,
  },
  {
    id: 'cl-cocacola',
    name: 'Coca-Cola',
    sector: 'fmcg',
    imageSlot: '/images/clients/coca-cola.png',
    needsVerification: true,
    verificationNote: VERIFY_NOTE,
  },
  {
    id: 'cl-nestle',
    name: 'Nestlé',
    sector: 'fmcg',
    imageSlot: '/images/clients/nestle.png',
    needsVerification: true,
    verificationNote: VERIFY_NOTE,
  },
  {
    id: 'cl-cargill',
    name: 'Cargill',
    sector: 'fmcg',
    imageSlot: '/images/clients/cargill.png',
    needsVerification: true,
    verificationNote: VERIFY_NOTE,
  },
  {
    id: 'cl-suj',
    name: 'SUJ',
    sector: 'fmcg',
    imageSlot: '/images/clients/suj.png',
    needsVerification: true,
    verificationNote: VERIFY_NOTE,
  },
  {
    id: 'cl-bridgestone',
    name: 'Bridgestone',
    sector: 'automotive',
    imageSlot: '/images/clients/bridgestone.png',
    needsVerification: true,
    verificationNote: VERIFY_NOTE,
  },
  {
    id: 'cl-kia',
    name: 'KIA',
    sector: 'automotive',
    imageSlot: '/images/clients/kia.png',
    needsVerification: true,
    verificationNote: VERIFY_NOTE,
  },
  {
    id: 'cl-vale',
    name: 'Vale',
    sector: 'chemical',
    imageSlot: '/images/clients/vale.png',
    needsVerification: true,
    verificationNote: VERIFY_NOTE,
  },
  {
    id: 'cl-bmj',
    name: 'BMJ',
    sector: 'other',
    imageSlot: '/images/clients/bmj.png',
    needsVerification: true,
    verificationNote: VERIFY_NOTE,
  },
  {
    id: 'cl-iss',
    name: 'ISS',
    sector: 'other',
    imageSlot: '/images/clients/iss.png',
    needsVerification: true,
    verificationNote: VERIFY_NOTE,
  },
];
