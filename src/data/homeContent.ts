import type { HomeContentData } from '../types/indoboiler';

export const HOME_CONTENT: HomeContentData = {
  brandName: 'PT. Indoboiler',
  tagline: 'Boiler & Pressure Vessel Services',
  motto: 'Quality Is Our Service',
  summary:
    'Specialist in Boiler, Pressure Vessel, and Water Treatment System across Indonesian industrial, marine, mining, and power plant sectors.',
  coreKeywords: [
    'Manufacture',
    'Installation',
    'Maintenance',
    'Trading',
    'Rental',
    'Repair',
    'Overhaul',
    'Assessment',
    'Contract Services',
    'Water Treatment Plant',
  ],
  kpis: [
    {
      id: 'kpi-years',
      label: 'Years Experience',
      value: '19',
      needsVerification: true,
      verificationNote: '[VERIFY 2026] Legacy count (19 vs 20+)',
    },
    {
      id: 'kpi-clients',
      label: 'Satisfied Clients',
      value: '259',
      needsVerification: true,
      verificationNote: '[VERIFY 2026] Legacy count (259 vs 260+)',
    },
    {
      id: 'kpi-projects',
      label: 'Completed Projects',
      value: '979',
      needsVerification: true,
      verificationNote: '[VERIFY 2026] Legacy count (979 vs 1,010+)',
    },
  ],
  biomassHighlight: {
    title: 'Customized Biomass Boilers',
    description:
      'Supplying, manufacturing, and installing customized biomass boilers with Denmark design reference for sustainable industrial steam.',
    needsVerification: true,
    verificationNote: '[VERIFY 2026] Confirm Denmark design partner status',
  },
};
