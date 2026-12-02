import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./global.css";

import StorefrontShell from "./layouts/StorefrontShell";
import HomePage from "./pages/HomePage/HomePage";
import InspirationPage from "./pages/InspirationPage/InspirationPage";
import CatalogSection from "./components/CatalogSection/CatalogSection";
import ProfilePage from "./pages/ProfilePage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <StorefrontShell>
              <HomePage />
            </StorefrontShell>
          }
        />
        <Route
          path="/inspiration"
          element={
            <StorefrontShell>
              <InspirationPage />
            </StorefrontShell>
          }
        />
        <Route
          path="/catalog"
          element={
            <StorefrontShell>
              <CatalogSection />
            </StorefrontShell>
          }
        />

        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/sign-in" element={<LoginPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
