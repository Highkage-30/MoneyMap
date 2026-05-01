import React, { createContext, useContext, useState } from "react";
import AlertDialog from "../components/alertbox/AlertDialog";
import type { AlertConfig, AlertType } from "@/types/alert.types";

interface AlertContextType {
  showAlert: (config: Partial<AlertConfig>) => void;
  showSuccess: (message: string) => void;
  showError: (message: string) => void;
  showWarning: (message: string) => void;
  showInfo: (message: string) => void;
  showConfirm: (message: string, onConfirm: () => void) => void;
}

const AlertContext = createContext<AlertContextType | null>(null);

export const useAlert = () => {
  const context = useContext(AlertContext);
  if (!context) {
    throw new Error("useAlert must be used within AlertProvider");
  }
  return context;
};

export const AlertProvider = ({ children }: { children: React.ReactNode }) => {
  const [alert, setAlert] = useState<AlertConfig>({
    open: false,
    type: "info",
    message: "",
  });

  const showAlert = (config: Partial<AlertConfig>) => {
    setAlert({
      open: true,
      type: config.type || "info",
      title: config.title,
      message: config.message || "",
      onConfirm: config.onConfirm,
      onCancel: () => setAlert((prev) => ({ ...prev, open: false })),
    });
  };

  const showSuccess = (message: string) =>
    showAlert({ type: "success", message });

  const showError = (message: string) =>
    showAlert({ type: "error", message });

  const showWarning = (message: string) =>
    showAlert({ type: "warning", message });

  const showInfo = (message: string) =>
    showAlert({ type: "info", message });

  const showConfirm = (message: string, onConfirm: () => void) =>
    showAlert({
      type: "confirm",
      message,
      onConfirm: () => {
        onConfirm();
        setAlert((prev) => ({ ...prev, open: false }));
      },
    });

  return (
    <AlertContext.Provider
      value={{
        showAlert,
        showSuccess,
        showError,
        showWarning,
        showInfo,
        showConfirm,
      }}
    >
      {children}

      {/* 🔥 GLOBAL ALERT */}
      <AlertDialog {...alert} />
    </AlertContext.Provider>
  );
};