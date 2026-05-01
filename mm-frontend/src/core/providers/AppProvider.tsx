import { ThemeProvider } from "@mui/material/styles";
import theme from "../theme/theme";
import React from "react";
import { AlertProvider } from "../../context/AlertContext";

interface Props {
  children: React.ReactNode;
}

export default function AppProvider({ children }: Props) {
  return (
    <ThemeProvider theme={theme}>
      <AlertProvider>
        {children}
      </AlertProvider>
    </ThemeProvider>
  );
}