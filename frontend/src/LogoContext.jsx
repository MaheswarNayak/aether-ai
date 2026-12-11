import { createContext, useEffect, useState } from "react";
import AetherLogo from "./media/logo/aether-logo.svg";
import AetherLogoDark from "./media/logo/aether-logo-dark.svg";
import System from "./models/system";

export const REFETCH_LOGO_EVENT = "refetch-logo";

function isLightMode() {
  return document.documentElement.getAttribute("data-theme") === "light";
}

/** Default Aether AI wordmark for the active theme (light text on dark UI and vice versa). */
function defaultLogo() {
  return isLightMode() ? AetherLogoDark : AetherLogo;
}

export const LogoContext = createContext();

export function LogoProvider({ children }) {
  const [logo, setLogo] = useState(defaultLogo);
  const [loginLogo, setLoginLogo] = useState(defaultLogo);
  const [isCustomLogo, setIsCustomLogo] = useState(false);

  async function fetchInstanceLogo() {
    try {
      const { isCustomLogo, logoURL } = await System.fetchLogo();
      // Only honor the server logo when an operator uploaded a custom one -
      // otherwise always show the Aether AI wordmark.
      if (isCustomLogo && logoURL) {
        setLogo(logoURL);
        setLoginLogo(logoURL);
        setIsCustomLogo(true);
      } else {
        const fallback = defaultLogo();
        setLogo(fallback);
        setLoginLogo(fallback);
        setIsCustomLogo(false);
      }
    } catch (err) {
      const fallback = defaultLogo();
      setLogo(fallback);
      setLoginLogo(fallback);
      setIsCustomLogo(false);
      console.error("Failed to fetch logo:", err);
    }
  }

  useEffect(() => {
    fetchInstanceLogo();
    window.addEventListener(REFETCH_LOGO_EVENT, fetchInstanceLogo);
    return () => {
      window.removeEventListener(REFETCH_LOGO_EVENT, fetchInstanceLogo);
    };
  }, []);

  return (
    <LogoContext.Provider value={{ logo, setLogo, loginLogo, isCustomLogo }}>
      {children}
    </LogoContext.Provider>
  );
}
