import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import React from "react";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  );
}