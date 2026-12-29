import type { ScopeGroup } from '../types/indoboiler';

export const SCOPE_OF_BUSINESS: ScopeGroup[] = [
  {
    id: 'scope-repair',
    title: '1. Boiler Repair',
    imageSlot: '/images/field/boiler-repair.jpg',
    items: [
      'Retubing boiler, economizer & superheater',
      'Condenser & heat exchanger retubing',
      'Furnace, grate, refractories & castable repair',
      'Burner modification & fuel conversion',
    ],
  },
  {
    id: 'scope-maintenance',
    title: '2. Boiler Service & Maintenance',
    imageSlot: '/images/field/boiler-maintenance.jpg',
    items: [
      'Service agreement & contract service',
      'Overhaul services',
      'Mechanical & chemical cleaning',
      'Water treatment system maintenance',
    ],
  },
  {
    id: 'scope-installation',
    title: '3. Boiler Installation',
    items: [
      'Fire tube & water tube boiler installation',
      'Piping installation',
      'Electrical & instrumentation',
    ],
  },
  {
    id: 'scope-inspection',
    title: '4. Boiler Inspection',
    items: [
      'Periodic inspection',
      'Remaining Life Assessment (RLA)',
    ],
  },
  {
    id: 'scope-energy',
    title: '5. Energy Saving & Environmental Services',
    items: [
      'Economizer system',
      'Burner fuel conversion',
      'Steam recovery',
      'ESP (Electrostatic Precipitator) & bag filter',
    ],
  },
  {
    id: 'scope-trading-rental',
    title: '6. Boiler Trading & Rental',
    items: [
      'Boiler tubes & pressure spare parts',
      'Boiler rental 1–30 TPH',
      'Instrumentation & safety device',
    ],
  },
  {
    id: 'scope-manufacture',
    title: '7. Pressure Parts Manufacture',
    items: [
      'Pressure vessel & storage tank',
      'Deaerator & blowdown system',
    ],
  },
];
