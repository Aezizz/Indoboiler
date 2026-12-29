export interface VerificationMeta {
  needsVerification?: boolean;
  verificationNote?: string;
}

export interface KpiStat extends VerificationMeta {
  id: string;
  label: string;
  value: string;
}

export interface HomeContentData {
  brandName: string;
  tagline: string;
  motto: string;
  summary: string;
  coreKeywords: string[];
  kpis: KpiStat[];
  biomassHighlight: {
    title: string;
    description: string;
    needsVerification?: boolean;
    verificationNote?: string;
  };
}

export interface ScopeGroup {
  id: string;
  title: string;
  items: string[];
  imageSlot?: string;
}

export interface IndoboilerCertification extends VerificationMeta {
  id: string;
  name: string;
  issuer: string;
  stampsOrCodes?: string[];
  imageSlot?: string;
}

export interface AuthorizedAgent {
  id: string;
  principal: string;
  country: string;
  focus: string;
}

export interface FeaturedProduct {
  id: string;
  name: string;
  capacity: string;
  fuel: string;
  highlights: string[];
  imageSlot: string;
}

export interface WtpItem {
  id: string;
  title: string;
  description: string;
}

export interface ClientLogo extends VerificationMeta {
  id: string;
  name: string;
  imageSlot: string;
}

export interface OfficeLocation extends VerificationMeta {
  id: string;
  label: string;
  address: string;
  phone?: string;
  fax?: string;
  email?: string;
  imageSlot?: string;
}

export interface DirectContact extends VerificationMeta {
  id: string;
  name: string;
  role?: string;
  phone: string;
}
