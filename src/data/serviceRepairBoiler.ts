import type { VerificationMeta } from '../types/indoboiler';

export interface FailureCauseItem {
  id: string;
  title: string;
  description: string;
}

export interface MaintenanceStep {
  id: string;
  title: string;
  details: string[];
}

export interface CatalogItem extends VerificationMeta {
  id: string;
  name: string;
  note?: string;
}

export interface ServiceRepairBoilerData {
  title: string;
  subtitle: string;
  overview: string;
  imageSlot: string;
  failureCauses: FailureCauseItem[];
  maintenanceChecklist: MaintenanceStep[];
  economizerCatalog: CatalogItem[];
  sparePartsCatalog: CatalogItem[];
}

export const SERVICE_REPAIR_BOILER_DATA: ServiceRepairBoilerData = {
  title: 'Service Repair Boiler',
  subtitle: 'Multi-Brand Boiler Repair, Maintenance & Spare Parts',
  overview:
    'Perbaikan dan pemeliharaan boiler multi-merek (unit Indoboiler maupun merek pihak ketiga) dengan dukungan teknisi lapangan, engineering, dan ketersediaan suku cadang.',
  imageSlot: '/images/field/boiler-repair.jpg',
  failureCauses: [
    {
      id: 'fail-scaling',
      title: 'Pipe Movement, Scaling & Mineral Deposits',
      description:
        'Kerak mineral dan pergerakan pipa menghambat perpindahan panas serta memicu overheating pada tube.',
    },
    {
      id: 'fail-corrosion',
      title: 'Corrosion & Leakage on Boiler Body',
      description:
        'Korosi internal/eksternal pada shell, drum, atau tube-sheet yang menyebabkan kebocoran tekanan.',
    },
    {
      id: 'fail-turbine',
      title: 'Turbine / Steam-Path Corrosion or Damage',
      description:
        'Carryover uap atau kualitas air yang tidak terjaga sehingga merusak jalur uap dan komponen turbin.',
    },
  ],
  maintenanceChecklist: [
    {
      id: 'maint-prep',
      title: '1. Prep & Hydrostatic / Leak / Scale Checks',
      details: [
        'Pemeriksaan kebocoran, uji hidrostatik, dan inspeksi ketebalan kerak internal.',
      ],
    },
    {
      id: 'maint-daily',
      title: '2. Daily Temperature & Pressure Monitoring',
      details: [
        'Pemantauan suhu gas buang, tekanan kerja uap, dan level air umpan secara berkala.',
      ],
    },
    {
      id: 'maint-cleaning',
      title: '3. External & Internal Cleaning',
      details: [
        'Pembersihan mekanikal/manual pada sisi api dan pembersihan kimia (chemical cleaning) atau steam/water flushing pada sisi air.',
      ],
    },
  ],
  economizerCatalog: [
    { id: 'eco-assess', name: 'Boiler Assessment' },
    { id: 'eco-burner', name: 'Burner Fuel Conversion' },
    {
      id: 'eco-steam',
      name: 'Steam Recovery',
      note: 'Steam audit, steam trap & guard',
    },
    { id: 'eco-eft', name: 'EFT (Electronic Fuel Treatment)' },
    {
      id: 'eco-electrolysis',
      name: 'Electrolysis System',
      needsVerification: true,
      verificationNote: '[VERIFY 2026] Confirm active product specification',
    },
    { id: 'eco-equip', name: 'Equipment' },
    { id: 'eco-esp', name: 'ESP (Electro Static Precipitator)' },
  ],
  sparePartsCatalog: [
    { id: 'sp-trading', name: 'Trading Boiler Spare Parts' },
    { id: 'sp-mounting', name: 'Boiler Mounting' },
    { id: 'sp-instr', name: 'Instrumentation' },
    { id: 'sp-safety', name: 'Safety Devices' },
    { id: 'sp-pressure', name: 'Pressure Parts' },
    { id: 'sp-tubes', name: 'Boiler Tubes' },
  ],
};
