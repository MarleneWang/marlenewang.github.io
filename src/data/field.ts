import data from './field-records.json';
import { canPublishFieldRecord } from './field-publication.mjs';
import { href } from './site';

export type FieldImage = {
  path: string;
  alt: string;
  caption?: string;
  captionZh?: string;
  width?: number;
  height?: number;
  thumbnail?: string;
  variants?: { path: string; width: number }[];
};

export type FieldRecord = {
  id: string;
  title: string;
  category: string;
  images: FieldImage[];
  date?: string;
  location?: string;
  operationStage?: string;
  context?: string;
  involvement?: ('Site observation' | 'Technical learning' | 'Engineering supervision' | 'Technical analysis' | 'Project contribution')[];
  relatedProjects?: string[];
  relatedArticles?: string[];
  details?: string[];
  order?: number;
  featured?: boolean;
  detailPage?: boolean;
  public: boolean;
  approval: 'pending' | 'approved' | 'withheld';
};

export const fieldRecords = (data.records as FieldRecord[])
  .filter(canPublishFieldRecord)
  .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

export const fieldPath = (id: string) => `experience/field/${id}/`;
export const fieldHref = (id: string) => href(fieldPath(id));
