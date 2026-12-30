export type Sector = 'Government' | 'Parastatal' | 'Private sector';
export type TenderStatus = 'Open' | 'Closing soon';
export type SubmissionMethod = 'External portal' | 'Email' | 'Physical submission' | 'Mastra-authorised';

export interface Tender {
  id: string;
  reference: string;
  title: string;
  organisation: string;
  sector: Sector;
  category: string;
  province: string;
  location: string;
  publishedAt: string;
  closesAt: string;
  estimatedValue?: string;
  summary: string;
  requirements: string[];
  submissionMethod: SubmissionMethod;
  submissionUrl?: string;
  submissionInstructions: string;
  sourceName: string;
  sourceUrl: string;
  lastVerifiedAt: string;
  status: TenderStatus;
  isSample: true;
}
