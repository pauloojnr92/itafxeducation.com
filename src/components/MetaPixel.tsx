"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";

const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;
const CONSENT_KEY = "itafx_cookie_consent";

export function MetaPixel() {
  const pathname = usePathname();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const check = () => localStorage.getItem(CONSENT_KEY) === "1";
    if (check()) { setAllowed(true); return; }
    const id = setInterval(() => { if (check()) { setAllowed(true); clearInterval(id); } }, 500);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!allowed || !PIXEL_ID || typeof window.fbq !== "function") return;

    if (pathname === "/") {
      fetch("/api/meta-pageview", { method: "POST" })
        .then((r) => r.json())
        .then((d) => {
          if (d.meta_event_id) {
            window.fbq!("track", "PageView", {}, { eventID: d.meta_event_id });
          } else {
            window.fbq!("track", "PageView");
          }
        })
        .catch(() => {
          window.fbq!("track", "PageView");
        });
    } else {
      window.fbq("track", "PageView");
    }
  }, [pathname, allowed]);

  if (!PIXEL_ID || !allowed || pathname.startsWith("/admin")) return null;

  return (
    <Script id="fb-pixel" strategy="afterInteractive">
      {`!function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '${PIXEL_ID}');`}
    </Script>
  );
}
