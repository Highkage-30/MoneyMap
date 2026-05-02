// AppProvider.tsx

import { ThemeProvider } from "@mui/material/styles";
import theme from "../theme/theme";
import { AlertProvider } from "../../context/AlertContext";
import { MenuProvider } from "./MenuProvider";
import React from "react";

export default function AppProvider({ children }: any) {
  return (
    <ThemeProvider theme={theme}>
      <AlertProvider>
        <MenuProvider>
          {children}
        </MenuProvider>
      </AlertProvider>
    </ThemeProvider>
  );
}