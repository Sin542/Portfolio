"use client";

import dynamic from "next/dynamic";
import { Frame } from "./Frame";
import { SignHandFallback } from "./SignHandFallback";

const SignHand3D = dynamic(() => import("./SignHand3D").then((mod) => mod.SignHand3D), {
  ssr: false,
  loading: () => (
    <div className="hand-viewport">
      <div className="hand-loading" role="status" aria-live="polite">
        <SignHandFallback />
        <span className="hand-note">Loading 3D view…</span>
      </div>
    </div>
  ),
});

/**
 * Interactive 3D hand showcase placed on the Sign Language project page.
 * All text stays real HTML above the 3D canvas. No sign language meaning is claimed.
 */
export function SignHandShowcase() {
  return (
    <section className="hand-showcase sketch" aria-labelledby="hand-showcase-title">
      <Frame />
      <div className="hand-copy">
        <h2 id="hand-showcase-title">3D Hand Model</h2>
        <p>
          An interactive open-palm hand preview built in Three.js for this project page. Drag to
          rotate. Decorative pose only.
        </p>
      </div>
      <SignHand3D />
    </section>
  );
}
