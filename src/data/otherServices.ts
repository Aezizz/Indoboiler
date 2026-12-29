import type { VerificationMeta } from '../types/indoboiler';

export interface OtherServiceItem extends VerificationMeta {
  id: string;
  name: string;
  description: string;
}

export interface OtherServiceMediaSlot {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface OtherServicesData {
  title: string;
  groupTitle: string;
  summary: string;
  items: OtherServiceItem[];
  mediaSlots: OtherServiceMediaSlot[];
}

export const OTHER_SERVICES_DATA: OtherServicesData = {
  title: 'Layanan Kami Lainnya',
  groupTitle: 'Refractory Lining & Industrial Environmental / Piping Support',
  summary:
    'Dukungan pekerjaan refractory lining, perpipaan, isolasi termal, serta sistem pengendalian emisi udara untuk pabrik industri.',
  items: [
    {
      id: 'os-ducting',
      name: 'Ducting',
      description: 'Fabrikasi dan instalasi jalur ducting gas buang maupun udara proses.',
    },
    {
      id: 'os-piping',
      name: 'Piping',
      description: 'Instalasi dan perbaikan jalur pipa uap, air umpan, dan utilitas pabrik.',
    },
    {
      id: 'os-insulating',
      name: 'Insulating',
      description: 'Pemasangan isolasi termal dan cladding untuk efisiensi energi dan keselamatan kerja.',
    },
    {
      id: 'os-dust-collector',
      name: 'Dust Collector',
      description: 'Pengadaan dan perawatan unit dust collector untuk pengendalian partikulat.',
    },
    {
      id: 'os-bag-filter',
      name: 'Bag Filter',
      description: 'Sistem filtrasi debu industri untuk menjaga kepatuhan baku mutu emisi.',
    },
    {
      id: 'os-esp',
      name: 'ESP (Electrostatic Precipitator)',
      description: 'Sistem penangkap partikulat elektrostatik untuk boiler berkapasitas besar.',
    },
  ],
  mediaSlots: [
    {
      id: 'media-ducting',
      src: '/images/field/ducting-plant-exterior.jpg',
      alt: 'Large exterior ducting and plant piping structure',
      caption: 'Exterior ducting & industrial piping structure',
    },
    {
      id: 'media-dust-collector',
      src: '/images/field/dust-collector-bag-filter.jpg',
      alt: 'Hopper, dust collector, and bag filter housing',
      caption: 'Hopper / dust collector & bag filter housing',
    },
  ],
};
