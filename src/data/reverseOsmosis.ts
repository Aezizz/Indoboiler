import type { VerificationMeta } from '../types/indoboiler';

export interface RoBenefitItem extends VerificationMeta {
  id: string;
  text: string;
}

export interface ConversionFactorItem extends VerificationMeta {
  label: string;
  value: string;
}

export interface ConversionGroup {
  id: string;
  category: string;
  items: ConversionFactorItem[];
}

export interface ReverseOsmosisData {
  title: string;
  subtitle: string;
  benefitsTitle: string;
  benefits: RoBenefitItem[];
  diagram: {
    src: string;
    alt: string;
    caption: string;
  };
  conversionGroups: ConversionGroup[];
}

export const REVERSE_OSMOSIS_DATA: ReverseOsmosisData = {
  title: 'Sistem Reverse Osmosis',
  subtitle: 'TOTAL SOLUTION — Design, Supply & installation Reverse Osmosis',
  benefitsTitle: 'FOR BOILER — Using RO Technology, we help you to:',
  benefits: [
    { id: 'ro-b1', text: 'Improve operation and steam purity' },
    {
      id: 'ro-b2',
      text: 'Reduce fuel cost',
      needsVerification: true,
      verificationNote: '[VERIFY 2026] benefit claim',
    },
    { id: 'ro-b3', text: 'Reduce boiler chemical treatment cost' },
    { id: 'ro-b4', text: 'Reduce pre-treatment cost' },
    { id: 'ro-b5', text: 'Improve condensate corrosion control' },
    { id: 'ro-b6', text: 'Remove/reduce hazardous acid and alkali chemicals' },
  ],
  diagram: {
    src: '/images/field/ro-system-diagram.jpg',
    alt: 'Reverse Osmosis boiler feedwater flow: feedwater treatment plant -> RO plant -> demineralized water tank -> degasifier -> BFP -> feedwater economizer -> boiler -> main steam stop valve -> steam turbine -> condenser -> cooling tower -> condensate return',
    caption:
      'RO Feedwater & Steam Cycle: Feedwater Treatment -> RO Plant -> Demin Tank -> Degasifier -> BFP -> Economizer -> Boiler -> Turbine -> Condenser -> Cooling Tower',
  },
  conversionGroups: [
    {
      id: 'cg-energy',
      category: 'Energy and Power',
      items: [
        { label: 'Hp', value: '0.7457 kW' },
        { label: 'Hp-hr', value: '2548 Btu' },
        { label: 'kW', value: '1.3415 hp' },
        { label: 'Watt-hr', value: '3.415 Btu' },
      ],
    },
    {
      id: 'cg-pressure',
      category: 'Pressure',
      items: [
        { label: 'Atm (32°F)', value: '760 mm Hg' },
        { label: 'Atm', value: '14.696 psi' },
        { label: 'Atm', value: '2116.8 lb/ft²' },
        { label: 'Atm', value: '1.033 kg/cm²' },
        { label: 'kg/cm²', value: '14.233 psi' },
      ],
    },
    {
      id: 'cg-temp',
      category: 'Temperature',
      items: [
        { label: '°C', value: '5/9 (°F − 32)' },
        { label: '°F', value: '9/5 (°C) + 32' },
        { label: '°F abs (R)', value: '°F + 460' },
        { label: 'K', value: '°C + 273' },
      ],
    },
    {
      id: 'cg-heat',
      category: 'Heat Transfer Coefficient',
      items: [
        {
          label: 'Btu/(hr·ft²·°F)',
          value: '1.0 pcu/(hr·ft²·°C)',
          needsVerification: true,
          verificationNote: '[VERIFY 2026]',
        },
        { label: 'Btu/(hr·ft²·°F)', value: '4.88 kcal/(hr·ft²·°C)' },
        { label: 'Btu/(hr·ft²·°F)', value: '0.00204 watt/(in²·°F)' },
      ],
    },
    {
      id: 'cg-flow',
      category: 'Fluid Flow',
      items: [
        {
          label: 'Cfm',
          value: '10.686 bbl/hr',
          needsVerification: true,
          verificationNote: '[VERIFY 2026]',
        },
        {
          label: 'Gpm',
          value: '1.429 bbl/hr',
          needsVerification: true,
          verificationNote: '[VERIFY 2026]',
        },
        {
          label: 'Gpm',
          value: '43.4 bbl/day',
          needsVerification: true,
          verificationNote: '[VERIFY 2026]',
        },
      ],
    },
    {
      id: 'cg-length',
      category: 'Length, Area and Volume',
      items: [
        {
          label: '1 ft³',
          value: '7.48 gal',
          needsVerification: true,
          verificationNote: '[VERIFY 2026]',
        },
        { label: '1 m³', value: '6.290 bbl' },
        { label: '1 ft', value: '30.48 cm' },
        { label: '1 gal', value: '3.785 liter' },
        { label: '1 m²', value: '10.76 ft²' },
      ],
    },
  ],
};
