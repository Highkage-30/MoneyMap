import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
} from "@mui/material";
import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const isAuthPage =
    location.pathname === "/login" ||
    location.pathname === "/signup";

  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1, // 🔥 ensures navbar above sidebar
      }}
    >
      <Toolbar>
        {/* 🔥 APP NAME */}
        <Typography
          variant="h6"
          sx={{
            cursor: "pointer",
            fontWeight: 600,
            letterSpacing: "0.5px",
          }}
          onClick={() => navigate("/")}
        >
          MoneyMap
        </Typography>

        {/* 🔥 PUSH RIGHT */}
        <Box sx={{ flexGrow: 1 }} />

        {/* 🔥 SHOW ONLY ON NON-AUTH PAGES */}
        {!isAuthPage && (
          <>
            <Button
              color="inherit"
              onClick={() => navigate("/login")}
              sx={{ textTransform: "none" }}
            >
              Login
            </Button>

            <Button
              color="inherit"
              onClick={() => navigate("/signup")}
              sx={{ textTransform: "none" }}
            >
              Signup
            </Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
}