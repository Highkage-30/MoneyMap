import { Box, Tooltip, Typography } from "@mui/material";
import LockIcon from "@mui/icons-material/Lock";
import React from "react";

export default function FormLabel({
  label,
  readOnly,
}: {
  label: string;
  readOnly?: boolean;
}) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        mb: 0.5,
        gap: "6px",
      }}
    >
      <Typography
        sx={{
          fontWeight: 500,
          color: readOnly ? "#9e9e9e" : "inherit",
        }}
      >
        {label}
      </Typography>

      {readOnly && (
        <Tooltip title="This field is read-only" arrow>
          <LockIcon sx={{ fontSize: 16, color: "#9e9e9e" }} />
        </Tooltip>
      )}
    </Box>
  );
}