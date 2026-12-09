"use client";

import Script from "next/script";
import { useRef, useState } from "react";

const scripts = [
  "/assets/js/vendor/jquery-3.7.1.min.js",
  "/assets/js/swiper-bundle.min.js",
  "/assets/js/bootstrap.min.js",
  "/assets/js/jquery.magnific-popup.min.js",
  "/assets/js/jquery.counterup.min.js",
  "/assets/js/tilt.jquery.min.js",
  "/assets/js/imagesloaded.pkgd.min.js",
  "/assets/js/isotope.pkgd.min.js",
  "/assets/js/jquery-ui.min.js",
  "/assets/js/lenis.min.js",
  "/assets/js/360.min.js",
  "/assets/js/panolens.min.js",
  "/assets/js/wow.min.js",
  "/assets/js/nice-select.min.js",
  "/assets/js/gsap.min.js",
  "/assets/js/ScrollTrigger.min.js",
  "/assets/js/SplitText.min.js",
  "/assets/js/main.js",
];

export default function LegacyAssets() {
  const [scriptIndex, setScriptIndex] = useState(0);
  const loadedScript = useRef<string | null>(null);
  const src = scripts[scriptIndex];

  if (!src) return null;

  return (
    <Script
      key={src}
      src={src}
      strategy="afterInteractive"
      onReady={() => {
        if (loadedScript.current === src) return;
        loadedScript.current = src;
        if (src === "/assets/js/swiper-bundle.min.js") {
          window.dispatchEvent(new Event("legacy-assets-ready"));
        }
        if (src === "/assets/js/panolens.min.js") {
          window.dispatchEvent(new Event("legacy-panolens-ready"));
        }
        setScriptIndex((index) => index + 1);
      }}
    />
  );
}