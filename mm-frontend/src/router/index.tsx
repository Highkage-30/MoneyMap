import { Routes, Route } from "react-router-dom";
import { Suspense, useEffect, useState } from "react";

import AppLayout from "../components/layout/AppLayout";
import DynamicRoutes from "./DynamicRoutes";
import React from "react";

import Login from "../pages/Login/LoginPage";
import Signup from "../pages/Signup/SignupPage";
import Home from "../pages/Home/Home";

import { useMenu } from "../core/providers/MenuProvider";

export default function AppRouter() {
  const { menu, fetchMenu } = useMenu();
  const [loading, setLoading] = useState(true);

  const isAuthenticated = !!localStorage.getItem("token");

  useEffect(() => {
    const init = async () => {
      if (isAuthenticated && menu.length === 0) {
        await fetchMenu();
      }
      setLoading(false);
    };

    init();
  }, [isAuthenticated]);

  if (loading) return <div>Loading...</div>;

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        {/* 🔓 PUBLIC */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* 🔥 ALWAYS USE LAYOUT */}
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />

          {/* 🔥 ONLY ADD DYNAMIC ROUTES IF LOGGED IN */}
          {isAuthenticated && DynamicRoutes()}
        </Route>
      </Routes>
    </Suspense>
  );
}