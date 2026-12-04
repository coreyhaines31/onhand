"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

// The live demo promises no telemetry, so it loads without the visit analytics tags.
export default function SiteAnalytics() {
  const pathname = usePathname();
  if (pathname === "/demo") return null;
  return (
    <>
      <Script
        src="https://tracerkit.com/t.js"
        data-key="tk_reSNBkS6vAJ2q-uW"
        strategy="afterInteractive"
      />
      <Script
        src="https://ingest.getuserproof.com/sdk.js"
        data-site="542c6d00-5847-4cda-84c2-dccc11b80915"
        strategy="afterInteractive"
      />
    </>
  );
}
