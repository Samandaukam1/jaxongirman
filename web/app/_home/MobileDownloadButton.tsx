"use client";

import { useEffect, useState } from "react";

import { AppleLogo, GooglePlayLogo } from "../_brand/StoreLogos";

type Platform = "ios" | "android" | "other" | null;

function detectPlatform(userAgent: string): Exclude<Platform, null> {
  if (/android/i.test(userAgent)) return "android";
  if (/iPhone|iPad|iPod/i.test(userAgent)) return "ios";
  return "other";
}

/**
 * Mobile hero download button that shows the matching store mark (Apple or
 * Google Play) based on the visitor's device user-agent.
 */
export function MobileDownloadButton() {
  const [platform, setPlatform] = useState<Platform>(null);

  useEffect(() => {
    setPlatform(detectPlatform(navigator.userAgent));
  }, []);

  return (
    <a className="lp-btn lp-btn-primary lp-mobile-only" href="/ilova">
      {platform === "ios" && (
        <span className="lp-btn-apple" aria-hidden>
          <AppleLogo />
        </span>
      )}
      {platform === "android" && <GooglePlayLogo />}
      {platform === "other" && (
        <span className="lp-btn-store-pair" aria-hidden>
          <span className="lp-btn-apple">
            <AppleLogo />
          </span>
          <GooglePlayLogo />
        </span>
      )}
      <span>Ilovani yuklab olish</span>
    </a>
  );
}
