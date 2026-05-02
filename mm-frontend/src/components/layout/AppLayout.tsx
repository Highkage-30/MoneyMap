import { Box, Toolbar } from "@mui/material";
import Navbar from "../navbar/Navbar";
import Sidebar from "../sidebar/Sidebar";
import { Outlet } from "react-router-dom";
import React from "react";

export default function AppLayout() {
  const isAuthenticated = !!localStorage.getItem("token");

  return (
    <Box sx={{ display: "flex" }}>
      {/* 🔥 ALWAYS SHOW NAVBAR */}
      <Navbar />

      {/* 🔥 SHOW SIDEBAR ONLY IF LOGGED IN */}
      {isAuthenticated && <Sidebar />}

      {/* MAIN CONTENT */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
        }}
      >
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
}