import type { ServiceItem } from '../types/company';

export const SERVICES: ServiceItem[] = [
  {
    id: 'srv-boiler-fab',
    slug: 'industrial-boiler-fabrication',
    title: 'Industrial Boiler Fabrication',
    summary:
      'Custom fire-tube, water-tube, dan thermal oil heater sesuai standar ASME Section I & VIII.',
    category: 'Manufacture & Installation',
  },
  {
    id: 'srv-pressure-vessel',
    slug: 'pressure-vessel-engineering',
    title: 'Pressure Vessel & Heat Exchanger',
    summary:
      'Desain, fabrikasi, dan sertifikasi bejana tekan, deaerator, serta shell-and-tube heat exchanger.',
    category: 'Manufacture & Installation',
  },
  {
    id: 'srv-retubing-overhaul',
    slug: 'boiler-retubing-overhaul',
    title: 'Boiler Retubing & Overhaul',
    summary:
      'Penggantian pipa boiler, refractory repair, dan overhaul mekanikal untuk memulihkan kapasitas uap.',
    category: 'Repair & Retubing',
  },
  {
    id: 'srv-boiler-rental',
    slug: 'mobile-boiler-rental',
    title: 'Industrial Boiler Rental',
    summary:
      'Unit boiler sewa siap operasi untuk kebutuhan darurat, shutdown pabrik, atau ekspansi sementara.',
    category: 'Rental & Trading',
  },
  {
    id: 'srv-rla-inspection',
    slug: 'remaining-life-assessment',
    title: 'RLA & NDT Inspection',
    summary:
      'Remaining Life Assessment (RLA), ultrasonic thickness, radiografi, dan pendampingan riksa uji PUBT.',
    category: 'Inspection & RLA',
  },
  {
    id: 'srv-water-treatment',
    slug: 'boiler-water-treatment',
    title: 'Boiler Water Treatment',
    summary:
      'Program kimia dan sistem softener/RO untuk mencegah kerak, korosi, dan carryover pada sistem uap.',
    category: 'Water Treatment Plant',
  },
];
