import { BrowserRouter } from "react-router-dom";
import AppProvider from "./core/providers/AppProvider";
import React from "react";
import AppRouter from "./router";

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;