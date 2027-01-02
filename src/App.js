import Stack from "./pages/Stack/Stack";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";
import { useEffect } from "react";
import Loader from "./components/Loader/Loader";
import CookieConsent from "./components/Consent/CookieConsent";
import { loadSeasonalEffects, cleanupSeasonalEffects } from "./pages/Pricing Layout/seasonalEffects";

import "./layout.css";

const App = () => {

  useEffect(() => {
    loadSeasonalEffects();
    return () => cleanupSeasonalEffects();
  }, []);

  return (
    <Loader minDuration={1000}>
      <Analytics />
      <SpeedInsights />
      <Stack />
      <CookieConsent />
    </Loader>
  );
};

export default App;