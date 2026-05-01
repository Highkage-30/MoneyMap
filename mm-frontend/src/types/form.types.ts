export type FieldType =
  | "text"
  | "password"
  | "email"
  | "number"
  | "currency"
  | "date"
  | "autocomplete"
  | "checkbox"
  | "radio";

export interface FieldOption {
  label: string;
  value: string | number;
}

export interface FieldConfig {
  type: FieldType;
  label: string;
  name: string;

  options?: FieldOption[];

  width?: number; 
  readOnly?: boolean;
  allOptions?: boolean;
}