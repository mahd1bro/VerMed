/**
 * Shared type definitions for the mobile app
 */

export type InputType = 'barcode' | 'ocr' | 'manual';

export type VerificationStatus = 'registered' | 'not_found' | 'error';

export interface GreenbookResult {
  status: VerificationStatus;
  title?: string;
  regNo?: string;
  link?: string;
  lastChecked: string;
}

export interface ProductAlert {
  title: string;
  description: string;
  link?: string;
}

export interface ProductLookup {
  id: string;
  inputType: InputType;
  inputValue: string;
  normalizedQuery: string;
  greenbook: GreenbookResult;
  alerts?: ProductAlert[];
  createdAt: string;
}

export interface SearchCandidate {
  id: string;
  name: string;
  regNo?: string;
  manufacturer?: string;
}

export interface ApiError {
  message: string;
  code?: string;
  retry?: boolean;
}
