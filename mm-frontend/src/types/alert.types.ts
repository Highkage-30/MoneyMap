export type AlertType =
  | "success"
  | "error"
  | "warning"
  | "info"
  | "confirm";

export interface AlertConfig {
  open: boolean;
  type: AlertType;
  title?: string;
  message: string;

  onConfirm?: () => void;
  onCancel?: () => void;
}