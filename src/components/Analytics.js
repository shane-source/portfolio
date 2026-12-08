"use client";

import { useEffect } from "react";
import Script from "next/script";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

/** Send a custom event to Google Analytics, if it is set up. Safe to call anywhere. */
export function track(name, params = {}) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }
}

/**
 * Google Analytics 4. Does nothing until NEXT_PUBLIC_GA_ID is set.
 * It also records the clicks that matter most for winning clients:
 * WhatsApp, phone, email, résumé downloads and social profile visits.
 */
export default function Analytics() {
  useEffect(() => {
    if (!GA_ID) return;
    function onClick(e) {
      const a = e.target.closest && e.target.closest("a[href]");
      if (!a) return;
      const href = a.getAttribute("href");
      const where = window.location.pathname;
      if (href.includes("wa.me")) track("whatsapp_click", { page: where });
      else if (href.startsWith("tel:")) track("phone_click", { page: where });
      else if (href.startsWith("mailto:")) track("email_click", { page: where });
      else if (href.endsWith(".pdf")) track("resume_download", { page: where });
      else if (href.includes("linkedin.com") || href.includes("github.com")) track("social_profile_click", { link: href });
      else if (href.includes("/#contact")) track("quote_button_click", { page: where, label: a.textContent.trim() });
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!GA_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
      </Script>
    </>
  );
}
