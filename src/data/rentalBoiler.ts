import type { VerificationMeta } from '../types/indoboiler';

export interface RentalFuelOption extends VerificationMeta {
  id: string;
  name: string;
}

export interface RentalUseCase extends VerificationMeta {
  id: string;
  title: string;
  description: string;
}

export interface RentalMediaSlot {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface RentalBoilerData {
  title: string;
  subtitle: string;
  summary: string;
  scope: string[];
  capacitiesTph: number[];
  capacityVerificationNote: string;
  fuels: RentalFuelOption[];
  useCases: RentalUseCase[];
  mediaSlots: RentalMediaSlot[];
}

export const RENTAL_BOILER_DATA: RentalBoilerData = {
  title: 'Rental Boiler',
  subtitle: 'Temporary & Backup Industrial & Marine Steam Solutions',
  summary:
    'Solusi sewa boiler sementara maupun cadangan untuk kebutuhan pabrik industri dan maritim, lengkap dengan pengiriman, instalasi, dan pendampingan teknis.',
  scope: [
    'Pengiriman (Delivery)',
    'Pemasangan (Installation)',
    'Start-Up',
    'Konsultasi & Training',
  ],
  capacitiesTph: [1, 2, 3, 5, 7.5, 10, 12],
  capacityVerificationNote:
    '[VERIFY 2026] Confirm active fleet range: 1–12 TPH vs legacy 1–10,000 kg/h & brochure 1–30 TPH.',
  fuels: [
    {
      id: 'fuel-gas',
      name: 'Natural Gas',
    },
    {
      id: 'fuel-oil',
      name: 'Liquid Fuel Oil',
      needsVerification: true,
      verificationNote:
        '[VERIFY 2026] Confirm fuel spec (legacy copy had typo "Liquid Peel Oil").',
    },
  ],
  useCases: [
    {
      id: 'uc-temp-cap',
      title: 'Cost-Effective Temporary Capacity',
      description:
        'Tambahan kapasitas uap tanpa investasi modal awal untuk kebutuhan proyek atau ekspansi sementara (referensi kontrak 3+ bulan).',
      needsVerification: true,
      verificationNote: '[VERIFY 2026] Confirm minimum rental duration (3+ months)',
    },
    {
      id: 'uc-plant-ops',
      title: 'Plant Operations Support',
      description:
        'Mendukung kebutuhan uap khusus seperti power plant cleaning, rubber lining, dan marine residue heating.',
    },
    {
      id: 'uc-emergency',
      title: 'Emergency Backup During Shutdown / Overhaul',
      description:
        'Menjaga kontinuitas produksi pabrik saat unit boiler utama menjalani overhaul atau perbaikan darurat.',
    },
    {
      id: 'uc-support',
      title: 'Multi-Brand Technical Support & Contract Warranty',
      description:
        'Dukungan teknisi berpengalaman untuk berbagai merek boiler dengan garansi dan layanan purna jual berbasis kontrak.',
    },
  ],
  mediaSlots: [
    {
      id: 'rental-exterior',
      src: '/images/field/boiler-plant-exterior.jpg',
      alt: 'Industrial boiler plant exterior structure',
      caption: 'Industrial boiler structure',
    },
    {
      id: 'rental-piping',
      src: '/images/field/boiler-piping-valves.jpg',
      alt: 'Boiler valves, pumps, and insulation',
      caption: 'Valves, pumps & steam piping insulation',
    },
    {
      id: 'rental-interior',
      src: '/images/field/boiler-interior-inspection.jpg',
      alt: 'Internal boiler inspection crew',
      caption: 'Internal boiler inspection crew',
    },
  ],
};
