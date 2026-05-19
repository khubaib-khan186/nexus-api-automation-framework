export interface ApiErrorMessage {
  message: string;
}

export interface ValidationErrorItem {
  field: string;
  message: string;
}

export type ApiErrorBody = ApiErrorMessage | ValidationErrorItem[];
