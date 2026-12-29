import type { IndoboilerCertification } from '../types/indoboiler';

export const INDOBOILER_CERTIFICATIONS: IndoboilerCertification[] = [
  {
    id: 'cert-pjk3',
    name: 'PJK3 DISNAKER',
    issuer: 'Kementerian Ketenagakerjaan RI',
    stampsOrCodes: ['PJK3', 'PUBT'],
    needsVerification: true,
    verificationNote: '[VERIFY 2026] Confirm active SKP PJK3 Disnaker expiry',
  },
  {
    id: 'cert-asme',
    name: 'ASME Boiler & Pressure Vessel',
    issuer: 'American Society of Mechanical Engineers',
    stampsOrCodes: ['S', 'U', 'R', 'NB / PP (Check)'],
    imageSlot: '/images/certs/asme-stamps.png',
    needsVerification: true,
    verificationNote: '[VERIFY 2026] Confirm active S, U, R stamps & NB/PP status',
  },
  {
    id: 'cert-iso-9001',
    name: 'ISO 9001:2015',
    issuer: 'LRQA / UKAS',
    stampsOrCodes: ['QMS'],
    imageSlot: '/images/certs/lrqa-ukas.png',
    needsVerification: true,
    verificationNote: '[VERIFY 2026] Confirm LRQA/UKAS certificate validity',
  },
  {
    id: 'cert-iso-45001',
    name: 'ISO 45001:2018',
    issuer: 'LRQA / UKAS',
    stampsOrCodes: ['OHSMS'],
    imageSlot: '/images/certs/lrqa-ukas.png',
    needsVerification: true,
    verificationNote: '[VERIFY 2026] Confirm LRQA/UKAS certificate validity',
  },
  {
    id: 'cert-iso-37001',
    name: 'ISO 37001:2016',
    issuer: 'LRQA / UKAS',
    stampsOrCodes: ['ABMS'],
    imageSlot: '/images/certs/lrqa-ukas.png',
    needsVerification: true,
    verificationNote: '[VERIFY 2026] Confirm ISO 37001:2016 Anti-Bribery status',
  },
];
