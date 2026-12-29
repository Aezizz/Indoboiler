import type { VerificationMeta } from '../types/indoboiler';

export interface EnergySavingProgram extends VerificationMeta {
  id: string;
  name: string;
  summary: string;
  unverifiedClaims?: string[];
}

export interface EnergySavingMediaSlot {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface EnergySavingData {
  title: string;
  subtitle: string;
  summary: string;
  programs: EnergySavingProgram[];
  mediaSlots: EnergySavingMediaSlot[];
}

export const ENERGY_SAVING_DATA: EnergySavingData = {
  title: 'Keseriusan Kami — Energy Saving Services',
  subtitle: 'Boiler Efficiency, Fuel Cost Reduction & Emission Mitigation',
  summary:
    'Program peningkatan performa dan efisiensi boiler industri untuk menekan biaya bahan bakar serta meminimalkan emisi termal dan gas buang.',
  programs: [
    {
      id: 'es-economizer',
      name: '1. Economizer',
      summary:
        'Finned spiral-tube heat recovery dari gas buang (250–275 °C menjadi 135–150 °C) untuk pemanasan awal air umpan dan mengurangi polusi termal; referensi desain Denmark & manufaktur Indoboiler.',
      needsVerification: true,
      verificationNote: '[VERIFY 2026] Confirm legacy savings/ROI & Denmark design partner',
      unverifiedClaims: ['5–7% fuel saving', 'ROI < 1 year'],
    },
    {
      id: 'es-o2-regulation',
      name: '2. O2 Regulation',
      summary:
        'Manajemen pembakaran untuk mengurangi kelebihan oksigen (excess O2/air) pada ruang bakar.',
      needsVerification: true,
      verificationNote: '[VERIFY 2026] Confirm combustion efficiency gain metric',
      unverifiedClaims: ['1–2% combustion efficiency gain'],
    },
    {
      id: 'es-assessment',
      name: '3. Boiler Assessment',
      summary:
        'Evaluasi performa dan rekomendasi teknis bersama kolaborator riset/akademik (referensi lama: BPPT & universitas).',
      needsVerification: true,
      verificationNote: '[VERIFY 2026] Check BRIN transition & active academic partners',
    },
    {
      id: 'es-burner-conversion',
      name: '4. Burner Fuel Conversion',
      summary:
        'Modifikasi atau instalasi burner gas maupun dual-fuel untuk boiler berbahan bakar minyak.',
      needsVerification: true,
      verificationNote: '[VERIFY 2026] Confirm legacy fuel conversion savings & ROI',
      unverifiedClaims: ['49–54% fuel saving', 'ROI < 6 months'],
    },
    {
      id: 'es-steam-recovery',
      name: '5. Steam Recovery',
      summary:
        'Audit distribusi uap, steam trap & guard, serta pemulihan kondensat/panas menuju feed tank atau deaerator.',
      needsVerification: true,
      verificationNote: '[VERIFY 2026] Confirm legacy steam recovery savings & ROI',
      unverifiedClaims: ['4% fuel saving', 'ROI < 6 months'],
    },
    {
      id: 'es-eft',
      name: '6. EFT (Electronic Fuel Treatment)',
      summary:
        'Program perlakuan bahan bakar untuk boiler berbahan bakar minyak dan genset; referensi desain LIPI & manufaktur Indoboiler.',
      needsVerification: true,
      verificationNote: '[VERIFY 2026] Check BRIN transition & EFT performance claims',
      unverifiedClaims: [
        '5% fuel saving',
        'Up to 20% emission reduction',
        'ROI < 1 year',
      ],
    },
  ],
  mediaSlots: [
    {
      id: 'es-crew',
      src: '/images/field/indoboiler-crew-safety-board.jpg',
      alt: 'Two Indoboiler technicians in blue coveralls by plant safety signage',
      caption: 'Indoboiler field technicians at plant safety area',
    },
    {
      id: 'es-collage',
      src: '/images/field/energy-plant-collage.jpg',
      alt: 'Industrial refinery, power-plant, and welding installation reference',
      caption: 'Industrial energy & welding installation reference',
    },
  ],
};
