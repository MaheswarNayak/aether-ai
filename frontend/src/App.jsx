import React, { Suspense } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { I18nextProvider } from "react-i18next";
import { AuthProvider } from "@/AuthContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import i18n from "./i18n";

import { PfpProvider } from "./PfpContext";
import { LogoProvider } from "./LogoContext";
import { FullScreenLoader } from "./components/Preloader";
import { ThemeProvider } from "./ThemeContext";
import { PWAModeProvider } from "./PWAContext";
import KeyboardShortcutsHelp from "@/components/KeyboardShortcutsHelp";
import ImageLightbox from "@/components/ImageLightbox";
import { ErrorBoundary } from "react-error-boundary";
import ErrorBoundaryFallback from "./components/ErrorBoundaryFallback";

export default function App() {
  const location = useLocation();
  return (
    <ErrorBoundary
      FallbackComponent={ErrorBoundaryFallback}
      onError={console.error}
      resetKeys={[location.pathname]}
    >
      <ThemeProvider>
        <PWAModeProvider>
          <Suspense fallback={<FullScreenLoader />}>
            <AuthProvider>
              <LogoProvider>
                <PfpProvider>
                  <I18nextProvider i18n={i18n}>
                    <div
                      aria-hidden="true"
                      className="fixed inset-0 -z-10 pointer-events-none overflow-hidden light:hidden"
                    >
                      <div
                        className="absolute -top-32 -left-24 w-[580px] h-[580px] rounded-full blur-[120px]"
                        style={{ backgroundColor: "rgba(56, 78, 112, 0.35)" }}
                      />
                      <div
                        className="absolute -bottom-36 -right-24 w-[560px] h-[560px] rounded-full blur-[120px]"
                        style={{ backgroundColor: "rgba(148, 163, 184, 0.16)" }}
                      />
                      <div
                        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[440px] h-[440px] rounded-full blur-[120px]"
                        style={{ backgroundColor: "rgba(71, 85, 105, 0.14)" }}
                      />
                    </div>
                    <Outlet />
                    <ToastContainer />
                    <KeyboardShortcutsHelp />
                    <ImageLightbox />
                  </I18nextProvider>
                </PfpProvider>
              </LogoProvider>
            </AuthProvider>
          </Suspense>
        </PWAModeProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
