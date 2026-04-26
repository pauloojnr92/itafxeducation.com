"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const KEY = "itafx_cookie_consent";

export function useCookieConsent() {
  const [consent, setConsent] = useState<boolean | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem(KEY);
    if (stored === "1") setConsent(true);
    else if (stored === "0") setConsent(false);
  }, []);

  function accept() {
    localStorage.setItem(KEY, "1");
    setConsent(true);
  }

  function decline() {
    localStorage.setItem(KEY, "0");
    setConsent(false);
  }

  return { consent, accept, decline };
}

export function CookieConsent() {
  const { consent, accept, decline } = useCookieConsent();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (consent === null && !localStorage.getItem(KEY)) {
      setVisible(true);
    }
  }, [consent]);

  if (!visible || consent !== null) return null;

  return (
    <div style={{
      position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 9999,
      background: "#0A0E1A", borderTop: "1px solid rgba(255,255,255,0.1)",
      padding: "16px 24px", display: "flex", alignItems: "center",
      justifyContent: "center", gap: 16, flexWrap: "wrap",
      fontFamily: "var(--font-body), sans-serif", fontSize: 14, color: "#ccc",
    }}>
      <p style={{ margin: 0, maxWidth: 600 }}>
        We use cookies for analytics and advertising measurement.
        See our <Link href="/cookies" style={{ color: "#4D6FEF", textDecoration: "underline" }}>Cookie Policy</Link>.
      </p>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={decline} style={{
          padding: "8px 18px", borderRadius: 6, border: "1px solid rgba(255,255,255,0.2)",
          background: "transparent", color: "#ccc", cursor: "pointer", fontSize: 13,
        }}>Decline</button>
        <button onClick={accept} style={{
          padding: "8px 18px", borderRadius: 6, border: "none",
          background: "#4D6FEF", color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 600,
        }}>Accept</button>
      </div>
    </div>
  );
}
