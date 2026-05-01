export type ColumnType =
  | "text"
  | "number"
  | "date"
  | "currency"
  | "status"
  | "action";

export interface ColumnConfig<T = any> {
  field: keyof T;
  header: string;
  type: ColumnType;

  enableSorting?: boolean;
  enableFiltering?: boolean;

  // 🔥 NEW
  size?: number;        // width control
  minSize?: number;
  maxSize?: number;

  render?: (row: T) => React.ReactNode;
}