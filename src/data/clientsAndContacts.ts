import type { ClientLogo, DirectContact, OfficeLocation } from '../types/indoboiler';

export const CLIENT_LOGOS: ClientLogo[] = [
  { id: 'cl-pertamina', name: 'Pertamina', imageSlot: '/images/clients/pertamina.png', needsVerification: true },
  { id: 'cl-unilever', name: 'Unilever', imageSlot: '/images/clients/unilever.png', needsVerification: true },
  { id: 'cl-suj', name: 'SUJ', imageSlot: '/images/clients/suj.png', needsVerification: true },
  { id: 'cl-indofood', name: 'Indofood', imageSlot: '/images/clients/indofood.png', needsVerification: true },
  { id: 'cl-bmj', name: 'BMJ', imageSlot: '/images/clients/bmj.png', needsVerification: true },
  { id: 'cl-mayora', name: 'Mayora', imageSlot: '/images/clients/mayora.png', needsVerification: true },
  { id: 'cl-cocacola', name: 'Coca-Cola', imageSlot: '/images/clients/coca-cola.png', needsVerification: true },
  { id: 'cl-iss', name: 'ISS', imageSlot: '/images/clients/iss.png', needsVerification: true },
  { id: 'cl-cargill', name: 'Cargill', imageSlot: '/images/clients/cargill.png', needsVerification: true },
  { id: 'cl-pp', name: 'PP', imageSlot: '/images/clients/pp.png', needsVerification: true },
  { id: 'cl-indonesiapower', name: 'Indonesia Power', imageSlot: '/images/clients/indonesia-power.png', needsVerification: true },
  { id: 'cl-kia', name: 'KIA', imageSlot: '/images/clients/kia.png', needsVerification: true },
  { id: 'cl-nestle', name: 'Nestlé', imageSlot: '/images/clients/nestle.png', needsVerification: true },
  { id: 'cl-vale', name: 'Vale', imageSlot: '/images/clients/vale.png', needsVerification: true },
  { id: 'cl-bridgestone', name: 'Bridgestone', imageSlot: '/images/clients/bridgestone.png', needsVerification: true },
];

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: 'loc-hq',
    label: 'Head Office',
    address: 'Jl. Puri Gading Raya Blok I-3 No. 5, Jati Melati, Bekasi, Jawa Barat',
    phone: '+62 21 8430 8899',
    fax: '+62 21 8430 8877',
    email: 'sales@indoboiler.co.id',
    imageSlot: '/images/facility/head-office-workshop.jpg',
  },
  {
    id: 'loc-workshop',
    label: 'Workshop',
    address:
      'Greenland International Warehouse Park, Cluster Batavia Blok AG No. 9, Delta Mas, Cikarang Pusat, Bekasi, Jawa Barat',
    phone: '+62 21 8430 8899',
    email: 'sales@indoboiler.co.id',
    imageSlot: '/images/facility/head-office-workshop.jpg',
  },
];

export const DIRECT_CONTACTS: DirectContact[] = [
  {
    id: 'dc-andri',
    name: 'Andri Zakaria',
    role: 'Marketing',
    phone: '0815 8414 8972',
    needsVerification: true,
    verificationNote: '[VERIFY 2026] Conflict: 0815 8414 8972 vs 0815 8414 6972',
  },
  {
    id: 'dc-zubair',
    name: 'Zubair Syamsu',
    phone: '0813 1020 3040',
    needsVerification: true,
    verificationNote: '[VERIFY 2026] Confirm active direct number',
  },
  {
    id: 'dc-mezari',
    name: 'Mezari Sjamsi',
    phone: '0812 8000 0000',
    needsVerification: true,
    verificationNote: '[VERIFY 2026] Confirm active direct number',
  },
  {
    id: 'dc-belapati',
    name: 'BelaPati',
    phone: '0812 8000 0001',
    needsVerification: true,
    verificationNote: '[VERIFY 2026] Confirm active direct number',
  },
  {
    id: 'dc-mursito',
    name: 'Mursito',
    phone: '0812 8000 0002',
    needsVerification: true,
    verificationNote: '[VERIFY 2026] Confirm active direct number',
  },
];
