export interface InstallationScopeItem {
  id: string;
  title: string;
  description: string;
}

export interface BoilerInstallationData {
  title: string;
  subtitle: string;
  summary: string;
  imageSlot: string;
  scopes: InstallationScopeItem[];
}

export const BOILER_INSTALLATION_DATA: BoilerInstallationData = {
  title: 'Pemasangan Boiler',
  subtitle: 'Industrial Boiler & Piping Installation',
  summary:
    'Layanan instalasi boiler industri lengkap mulai dari pemasangan unit fire-tube & water-tube, perpipaan uap, instrumentasi, hingga commissioning.',
  imageSlot: '/images/field/boiler-maintenance.jpg',
  scopes: [
    {
      id: 'inst-unit',
      title: 'Fire Tube & Water Tube Boiler',
      description:
        'Pemasangan unit boiler baru maupun relokasi unit eksisting sesuai standar keselamatan pabrik.',
    },
    {
      id: 'inst-piping',
      title: 'Piping Installation',
      description:
        'Instalasi jalur pipa uap (steam header), feedwater, blowdown, dan kondensat.',
    },
    {
      id: 'inst-electrical',
      title: "Electrical & Boiler's Instrumentation",
      description:
        'Integrasi panel kontrol, sensor level, pressure transmitter, dan sistem proteksi burner.',
    },
    {
      id: 'inst-commissioning',
      title: 'Commissioning & Testing',
      description:
        'Uji fungsi, hydrotest, boiler firing test, dan penyetelan pembakaran sebelum serah terima.',
    },
    {
      id: 'inst-deaerator',
      title: 'Deaerator System',
      description:
        'Pemasangan sistem deaerator untuk menghilangkan oksigen terlarut pada air umpan boiler.',
    },
    {
      id: 'inst-blowdown',
      title: 'Blowdown System',
      description:
        'Instalasi continuous & intermittent blowdown beserta flash tank untuk kontrol TDS.',
    },
    {
      id: 'inst-energy',
      title: 'Energy Saving Services',
      description:
        'Integrasi economizer dan heat recovery guna meningkatkan efisiensi termal sistem uap.',
    },
  ],
};
