export type ServiceCategory =
  | 'Manufacture & Installation'
  | 'Repair & Retubing'
  | 'Rental & Trading'
  | 'Inspection & RLA'
  | 'Water Treatment Plant';

export interface CompanyMetric {
  id: string;
  label: string;
  value: string;
  unit?: string;
}

export type MetricItem = CompanyMetric;

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  code?: string;
  validUntil?: string;
  note?: string;
  certificateImageSlot: string;
  needsVerification?: boolean;
}

export type CertificationItem = Certification;

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: ServiceCategory;
}

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  sector: 'Oil & Gas' | 'FMCG' | 'Marine' | 'Power Plant';
  location: string;
  year: number;
  category: string;
  summary?: string;
  imagePath?: string;
}

export interface ExecutiveMember {
  id: string;
  name: string;
  role: string;
  photoSlot: string;
  needsVerification?: boolean;
}

export type ExecutiveItem = ExecutiveMember;

export interface ExecutiveNoteData {
  title: string;
  greeting: string;
  paragraphs: string[];
  asmeSince: string;
  authorName: string;
  authorRole: string;
  portraitSlot: string;
  needsVerification?: boolean;
}

export interface VisionMissionData {
  visionSlot: string;
  missionSlots: string[];
  goalsSlots: string[];
  needsVerification?: boolean;
}

export interface BranchLocation {
  id: string;
  city: string;
  region: string;
  address: string;
  phone?: string;
  isHeadquarters?: boolean;
  needsVerification?: boolean;
}

export interface CompanyProfile {
  name: string;
  tagline: string;
  metrics: CompanyMetric[];
  executiveNote: ExecutiveNoteData;
  visionMission: VisionMissionData;
  certifications: Certification[];
  executives: ExecutiveMember[];
  locations: BranchLocation[];
}

export type CompanyProfileData = CompanyProfile;
