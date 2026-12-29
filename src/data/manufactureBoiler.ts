import type { VerificationMeta } from '../types/indoboiler';

export interface ManufacturePillar extends VerificationMeta {
  id: string;
  title: string;
  summary: string;
  unverifiedClaims?: string[];
}

export interface ManufactureMediaSlot {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface ManufactureBoilerData {
  title: string;
  subtitle: string;
  summary: string;
  pillars: ManufacturePillar[];
  capabilities: string[];
  clientMentions: {
    name: string;
    needsVerification: boolean;
  }[];
  mediaSlots: ManufactureMediaSlot[];
}

export const MANUFACTURE_BOILER_DATA: ManufactureBoilerData = {
  title: 'Manufacture Boiler',
  subtitle: 'Industrial & Marine Boiler & Pressure Vessel Manufacturing',
  summary:
    'Manufaktur boiler dan bejana tekan (termasuk pressure vessel sistem refrigerasi) untuk sektor industri dan maritim dengan standar rekayasa terukur.',
  pillars: [
    {
      id: 'pillar-engineering',
      title: '1. Engineering & SDM',
      summary:
        'Didukung tenaga ahli berpengalaman menggunakan AutoCAD untuk desain teknis serta PV Lite untuk perhitungan tekanan dan berat pada desain maritim.',
      needsVerification: true,
      verificationNote: '[VERIFY 2026] Confirm exact engineering roster & software license scope',
    },
    {
      id: 'pillar-efficiency',
      title: '2. Energy Efficiency',
      summary:
        'Perancangan perpindahan panas dan sistem pembakaran yang berfokus pada penurunan biaya operasional bahan bakar pabrik.',
    },
    {
      id: 'pillar-emission',
      title: '3. Low Emission',
      summary:
        'Praktik manufaktur dan konfigurasi pembakaran yang meminimalkan emisi gas buang dan polusi lingkungan.',
    },
    {
      id: 'pillar-conversion',
      title: '4. Fuel Conversion',
      summary:
        'Kemampuan modifikasi burner dan konversi bahan bakar untuk menyesuaikan ketersediaan energi di lokasi pabrik.',
      needsVerification: true,
      verificationNote: '[VERIFY 2026] Legacy claims require engineering audit before publishing',
      unverifiedClaims: [
        'Up to 50% fuel savings',
        'ROI < 6 months',
      ],
    },
  ],
  capabilities: [
    'Unit manufacturing (fire-tube, water-tube & pressure vessel)',
    'Factory installation & commissioning',
    'Boiler rental (1–30 TPH)',
    'Multi-brand service & maintenance',
    'Refractory lining, piping & insulation',
    'ESP (Electrostatic Precipitator) integration',
  ],
  clientMentions: [
    { name: 'Bridgestone', needsVerification: true },
    { name: 'Nestlé', needsVerification: true },
    { name: 'Unilever', needsVerification: true },
    { name: 'Coca-Cola', needsVerification: true },
    { name: 'Wilmar', needsVerification: true },
    { name: 'Pertamina', needsVerification: true },
    { name: 'RS RSCM', needsVerification: true },
    { name: 'KIA', needsVerification: true },
  ],
  mediaSlots: [
    {
      id: 'media-unit',
      src: '/images/field/horizontal-boiler-unit.jpg',
      alt: 'Horizontal boiler with burner and piping',
      caption: 'Horizontal boiler unit with burner & piping assembly',
    },
    {
      id: 'media-inspection',
      src: '/images/field/boiler-inspection-collage.png',
      alt: 'Ultrasonic thickness gauge and tube-sheet inspection',
      caption: 'Ultrasonic thickness gauge & tube-sheet inspection',
    },
    {
      id: 'media-team',
      src: '/images/field/field-team-group.jpg',
      alt: 'Engineering and field crew group photo',
      caption: 'Engineering & field execution crew',
    },
  ],
};
