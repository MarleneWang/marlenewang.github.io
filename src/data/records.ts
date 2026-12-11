import data from './records.json';

export type TimelineEntry = {
  title: string;
  organization?: string;
  department?: string;
  sector?: string;
  period?: string;
  location?: string;
  description?: string;
  status?: string;
  details?: string[];
  responsibilities?: string[];
  practice?: string[];
  focus?: string[];
  photo?: { path: string; alt: string; caption?: string };
  contributions?: string[];
  projects?: string[];
  articles?: string[];
  url?: string;
};

export type Credential = {
  id?: string;
  title: string;
  organization?: string;
  issueDate?: string;
  expiryDate?: string;
  period?: string;
  description?: string;
  credentialId?: string;
  showCredentialId?: boolean;
  url?: string;
  skills?: string[];
};

export type Skill = {
  name: string;
  status?: 'Professional focus' | 'Currently learning' | 'Future direction';
  projects?: string[];
  articles?: string[];
  credentials?: string[];
};

type ExpertiseGroup = { title: string; description: string; skills: (string | Skill)[]; };
type Interest = {
  title: string;
  description?: string;
  image?: string;
  alt?: string;
  page?: string;
  gallery?: { image: string; alt: string; caption?: string; width?: number; height?: number }[];
};

type CommunityRecord = {
  title: string;
  category: string;
  organization?: string;
  period?: string;
  role?: string;
  credentials?: string[];
  contribution?: string;
  image?: string;
  alt?: string;
  status: 'planned' | 'completed';
  public: boolean;
};

export const community = (data.community as CommunityRecord[])
  .filter(entry => entry.status === 'completed' && entry.public === true);
export const experience = data.experience as TimelineEntry[];
export const education = data.education as TimelineEntry[];
export const credentials = data.certifications as Credential[];
export const expertiseGroups = data.expertise as ExpertiseGroup[];
export const interests = data.interests as Interest[];
