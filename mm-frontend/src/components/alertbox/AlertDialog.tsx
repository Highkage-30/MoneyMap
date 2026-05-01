import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
} from "@mui/material";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";
import WarningIcon from "@mui/icons-material/Warning";
import InfoIcon from "@mui/icons-material/Info";

import type { AlertConfig } from "@/types/alert.types";
import React from "react";

const getIcon = (type: string) => {
  switch (type) {
    case "success":
      return <CheckCircleIcon color="success" />;
    case "error":
      return <ErrorIcon color="error" />;
    case "warning":
      return <WarningIcon color="warning" />;
    case "info":
      return <InfoIcon color="info" />;
    case "confirm":
      return <WarningIcon color="warning" />;
    default:
      return null;
  }
};

export default function AlertDialog({
  open,
  type,
  title,
  message,
  onConfirm,
  onCancel,
}: AlertConfig) {
  return (
    <Dialog open={open} onClose={onCancel} maxWidth="xs" fullWidth>
      
      {title && <DialogTitle>{title}</DialogTitle>}

      <DialogContent>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {getIcon(type)}
          <Typography>{message}</Typography>
        </Box>
      </DialogContent>

      <DialogActions>
        {/* CANCEL */}
        {(type === "confirm" || onCancel) && (
          <Button onClick={onCancel} color="secondary">
            Cancel
          </Button>
        )}

        {/* OK / CONFIRM */}
        <Button
          onClick={onConfirm || onCancel}
          variant="contained"
          color={
            type === "error"
              ? "error"
              : type === "warning"
              ? "warning"
              : type === "success"
              ? "success"
              : "primary"
          }
        >
          {type === "confirm" ? "Confirm" : "OK"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}