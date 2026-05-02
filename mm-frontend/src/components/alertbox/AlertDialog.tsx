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

const getConfig = (type: string) => {
  switch (type) {
    case "success":
      return { bg: "#2e7d32", color: "#fff", icon: <CheckCircleIcon /> };
    case "error":
      return { bg: "#d32f2f", color: "#fff", icon: <ErrorIcon /> };
    case "warning":
      return { bg: "#ed6c02", color: "#fff", icon: <WarningIcon /> };
    case "info":
      return { bg: "#0288d1", color: "#fff", icon: <InfoIcon /> };
    case "confirm":
      return {
        bg: "#ffffff",
        color: "#000",
        icon: <WarningIcon color="warning" />,
      };
    default:
      return { bg: "#ffffff", color: "#000", icon: null };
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
  const { bg, color, icon } = getConfig(type);
  const isConfirm = type === "confirm";

  return (
    <Dialog
      open={open}
      onClose={onCancel}
      maxWidth="xs"
      fullWidth
      sx={{
        "& .MuiPaper-root": {
          backgroundColor: `${bg} !important`,
          color: `${color} !important`,
          borderRadius: "12px !important",
          overflow: "hidden",
          boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
        },
      }}
    >
      {/* TITLE */}
      {title && (
        <DialogTitle sx={{ color }}>
          {title}
        </DialogTitle>
      )}

      {/* CONTENT */}
      <DialogContent>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {React.cloneElement(icon as any, {
            sx: { color },
          })}
          <Typography sx={{ color }}>
            {message}
          </Typography>
        </Box>
      </DialogContent>

      {/* ACTIONS */}
      <DialogActions>
        {(isConfirm || onCancel) && (
          <Button onClick={onCancel} sx={{ color }}>
            Cancel
          </Button>
        )}

        <Button
          onClick={onConfirm || onCancel}
          variant={isConfirm ? "contained" : "outlined"}
          sx={{
            color: isConfirm ? "#fff" : color,
            borderColor: color,
            ...(isConfirm && {
              backgroundColor: "#1976d2",
              "&:hover": {
                backgroundColor: "#1565c0",
              },
            }),
          }}
        >
          {isConfirm ? "Confirm" : "OK"}
        </Button>
      </DialogActions>
    </Dialog>
  );
} 