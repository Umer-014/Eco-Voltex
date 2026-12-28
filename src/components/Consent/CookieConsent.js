import { useEffect, useState } from "react";
import "./cookieConsent.css";

const GA_ID = "G-PHJ9KG43FT";
const KEY = "ev_analytics_consent";
export const OPEN_EVENT = "ev:cookie-settings";

function readChoice() {
  try {
    return window.localStorage.getItem(KEY);
  } catch (error) {
    return null;
  }
}

function startAnalytics() {
  window[`ga-disable-${GA_ID}`] = false;
  if (document.getElementById("ga-script")) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);
  const script = document.createElement("script");
  script.id = "ga-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

function stopAnalytics() {
  window[`ga-disable-${GA_ID}`] = true;
  const host = window.location.hostname.replace(/^www\./, "");
  document.cookie.split(";").forEach((cookie) => {
    const name = cookie.split("=")[0].trim();
    if (!name.startsWith("_ga")) return;
    ["", `; domain=.${host}`].forEach((domain) => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
    });
  });
}

const CookieConsent = () => {
  const [open, setOpen] = useState(() => !readChoice());

  useEffect(() => {
    if (readChoice() === "accepted") startAnalytics();
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  const choose = (choice) => {
    try {
      window.localStorage.setItem(KEY, choice);
    } catch (error) {
      // Storage blocked: the choice lasts until the page is reloaded
    }
    if (choice === "accepted") startAnalytics();
    else stopAnalytics();
    setOpen(false);
  };

  if (!open) return null;

  return (
    <section className="cookie-consent" aria-label="Cookie choices">
      <p>
        We’d like to use Google Analytics cookies to see how visitors use our
        site, so we can improve it. They are only set if you accept.
      </p>
      <div className="cookie-consent__actions">
        <button type="button" onClick={() => choose("rejected")}>Reject</button>
        <button type="button" onClick={() => choose("accepted")}>Accept</button>
      </div>
    </section>
  );
};

export default CookieConsent;
