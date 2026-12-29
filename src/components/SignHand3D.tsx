"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { SignHandFallback } from "./SignHandFallback";

type Status = "loading" | "ready" | "fallback";

function hasWebGLSupport(): boolean {
  try {
    const testCanvas = document.createElement("canvas");
    return Boolean(testCanvas.getContext("webgl2") || testCanvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Lightweight, stylized open-palm 3D hand built in Three.js (~22 draw calls).
 * Decorative pose only — no sign language meaning is claimed.
 * Caps pixel ratio at 2, pauses when off-screen, and falls back to a static SVG
 * when reduced motion is requested or WebGL is unavailable.
 */
export function SignHand3D() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [fallbackReason, setFallbackReason] = useState<"motion" | "webgl" | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) {
      setFallbackReason("motion");
      setStatus("fallback");
      return;
    }

    if (!hasWebGLSupport()) {
      setFallbackReason("webgl");
      setStatus("fallback");
      return;
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      setFallbackReason("webgl");
      setStatus("fallback");
      return;
    }

    // Rule: never exceed pixel ratio 2.
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 320;
    renderer.setSize(width, height, false);
    renderer.domElement.className = "hand-canvas";
    renderer.domElement.setAttribute("role", "img");
    renderer.domElement.setAttribute(
      "aria-label",
      "Interactive 3D open-palm hand model. Drag to rotate.",
    );
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    camera.position.set(0, 0.35, 6.2);

    // Balanced lighting tailored for dark navy + violet palette.
    const ambient = new THREE.HemisphereLight(0xede9fe, 0x1e1b4b, 0.95);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.55);
    keyLight.position.set(3.2, 4.5, 5.0);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xa78bfa, 1.35);
    rimLight.position.set(-4.0, 2.2, -3.5);
    scene.add(rimLight);

    const handMat = new THREE.MeshStandardMaterial({
      color: 0xc4b5fd,
      roughness: 0.36,
      metalness: 0.12,
      emissive: 0x2e1065,
      emissiveIntensity: 0.22,
    });

    const accentMat = new THREE.MeshStandardMaterial({
      color: 0xa78bfa,
      roughness: 0.28,
      metalness: 0.25,
      emissive: 0x4c1d95,
      emissiveIntensity: 0.3,
    });

    const geometries: THREE.BufferGeometry[] = [];
    const track = <T extends THREE.BufferGeometry>(geo: T): T => {
      geometries.push(geo);
      return geo;
    };

    const handGroup = new THREE.Group();
    handGroup.position.y = -0.3;
    scene.add(handGroup);

    // Rounded palm silhouette (1 draw call).
    const palmShape = new THREE.Shape();
    palmShape.moveTo(-0.56, -0.68);
    palmShape.quadraticCurveTo(-0.76, -0.58, -0.78, -0.2);
    palmShape.lineTo(-0.82, 0.42);
    palmShape.quadraticCurveTo(-0.82, 0.78, -0.45, 0.84);
    palmShape.lineTo(0.45, 0.84);
    palmShape.quadraticCurveTo(0.78, 0.78, 0.76, 0.38);
    palmShape.lineTo(0.7, -0.22);
    palmShape.quadraticCurveTo(0.66, -0.62, 0.46, -0.68);
    palmShape.closePath();

    const palmGeo = track(
      new THREE.ExtrudeGeometry(palmShape, {
        depth: 0.3,
        bevelEnabled: true,
        bevelThickness: 0.14,
        bevelSize: 0.11,
        bevelSegments: 4,
        curveSegments: 12,
      }),
    );
    palmGeo.center();
    const palmMesh = new THREE.Mesh(palmGeo, handMat);
    palmMesh.position.set(0, 0.05, 0);
    handGroup.add(palmMesh);

    // Subtle palm center pad accent (1 draw call).
    const padGeo = track(new THREE.SphereGeometry(0.44, 18, 14));
    const padMesh = new THREE.Mesh(padGeo, accentMat);
    padMesh.scale.set(1.15, 0.92, 0.34);
    padMesh.position.set(0.02, -0.1, 0.22);
    handGroup.add(padMesh);

    // Wrist cylinder (1 draw call).
    const wristGeo = track(new THREE.CylinderGeometry(0.5, 0.56, 0.9, 18));
    const wristMesh = new THREE.Mesh(wristGeo, accentMat);
    wristMesh.scale.set(1.08, 1, 0.62);
    wristMesh.position.set(-0.04, -1.08, -0.02);
    handGroup.add(wristMesh);

    // Helper to add a segmented open finger (3 rounded capsules per finger = 12 draw calls, 2 for thumb).
    const addFinger = (
      x: number,
      y: number,
      z: number,
      radius: number,
      lengths: number[],
      spreadZ: number,
      tiltX: number,
    ) => {
      const base = new THREE.Group();
      base.position.set(x, y, z);
      base.rotation.z = spreadZ;
      base.rotation.x = tiltX;
      handGroup.add(base);

      let cursor = base;
      lengths.forEach((len, idx) => {
        const segGroup = new THREE.Group();
        const r = radius * (1 - idx * 0.08);
        const geo = track(new THREE.CapsuleGeometry(r, len, 6, 12));
        const mesh = new THREE.Mesh(geo, handMat);
        mesh.position.y = len / 2 + r * 0.35;
        segGroup.add(mesh);
        // Gentle natural curve forward on upper segments.
        segGroup.rotation.x = idx === 0 ? 0.03 : 0.05;
        cursor.add(segGroup);

        const nextPivot = new THREE.Group();
        nextPivot.position.y = len + r * 0.72;
        segGroup.add(nextPivot);
        cursor = nextPivot;
      });
    };

    // Four upright slightly spread fingers (open palm, palm facing forward).
    addFinger(-0.62, 0.74, 0.0, 0.165, [0.44, 0.34, 0.25], 0.14, 0.02); // Index
    addFinger(-0.2, 0.82, 0.02, 0.172, [0.5, 0.38, 0.27], 0.03, 0.0); // Middle
    addFinger(0.24, 0.78, 0.0, 0.165, [0.46, 0.35, 0.26], -0.06, 0.02); // Ring
    addFinger(0.62, 0.62, -0.02, 0.142, [0.34, 0.26, 0.21], -0.17, 0.04); // Pinky

    // Thumb angled gently outward from the side of the palm.
    const thumbPivot = new THREE.Group();
    thumbPivot.position.set(-0.78, -0.24, 0.12);
    thumbPivot.rotation.set(0.18, 0.28, 0.76);
    handGroup.add(thumbPivot);

    const thumbSeg1 = new THREE.Mesh(
      track(new THREE.CapsuleGeometry(0.185, 0.42, 6, 12)),
      handMat,
    );
    thumbSeg1.position.y = 0.28;
    thumbPivot.add(thumbSeg1);

    const thumbTipPivot = new THREE.Group();
    thumbTipPivot.position.set(0, 0.6, 0);
    thumbTipPivot.rotation.z = -0.18;
    thumbPivot.add(thumbTipPivot);

    const thumbSeg2 = new THREE.Mesh(
      track(new THREE.CapsuleGeometry(0.162, 0.34, 6, 12)),
      handMat,
    );
    thumbSeg2.position.y = 0.22;
    thumbTipPivot.add(thumbSeg2);

    // Subtle decorative halo ring behind the hand (1 draw call).
    const ringGeo = track(new THREE.TorusGeometry(1.95, 0.022, 10, 64));
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xa78bfa,
      transparent: true,
      opacity: 0.35,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.set(0, 0.18, -0.85);
    handGroup.add(ringMesh);

    // Total draw calls ≈ 18 meshes (well under the 60 draw call budget).
    let targetRotY = -0.18;
    let targetRotX = 0.04;
    let currentRotY = targetRotY;
    let currentRotX = targetRotX;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let isVisible = true;
    let rafId = 0;
    const startTime = performance.now();

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      renderer.domElement.setPointerCapture?.(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      targetRotY = Math.max(-1.1, Math.min(1.1, targetRotY + dx * 0.008));
      targetRotX = Math.max(-0.45, Math.min(0.45, targetRotX + dy * 0.006));
    };
    const onPointerUp = (e: PointerEvent) => {
      dragging = false;
      renderer.domElement.releasePointerCapture?.(e.pointerId);
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(rafId);
      setFallbackReason("webgl");
      setStatus("fallback");
    };

    const onResize = () => {
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 320;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    const onMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        cancelAnimationFrame(rafId);
        setFallbackReason("motion");
        setStatus("fallback");
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    const dom = renderer.domElement;
    dom.addEventListener("pointerdown", onPointerDown);
    dom.addEventListener("pointermove", onPointerMove);
    dom.addEventListener("pointerup", onPointerUp);
    dom.addEventListener("pointercancel", onPointerUp);
    dom.addEventListener("webglcontextlost", onContextLost);
    window.addEventListener("resize", onResize);
    motionQuery.addEventListener("change", onMotionChange);

    setStatus("ready");

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;
      const elapsed = (now - startTime) * 0.001;
      const idleWave = dragging ? 0 : Math.sin(elapsed * 0.9) * 0.12;
      currentRotY += (targetRotY + idleWave - currentRotY) * 0.08;
      currentRotX += (targetRotX - currentRotX) * 0.08;
      handGroup.rotation.y = currentRotY;
      handGroup.rotation.x = currentRotX;
      handGroup.position.y = -0.3 + Math.sin(elapsed * 1.2) * 0.08;
      ringMesh.rotation.z = elapsed * 0.12;
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      dom.removeEventListener("pointerdown", onPointerDown);
      dom.removeEventListener("pointermove", onPointerMove);
      dom.removeEventListener("pointerup", onPointerUp);
      dom.removeEventListener("pointercancel", onPointerUp);
      dom.removeEventListener("webglcontextlost", onContextLost);
      window.removeEventListener("resize", onResize);
      motionQuery.removeEventListener("change", onMotionChange);
      for (const geo of geometries) geo.dispose();
      handMat.dispose();
      accentMat.dispose();
      ringMat.dispose();
      renderer.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
  }, []);

  if (status === "fallback") {
    return (
      <div className="hand-viewport">
        <SignHandFallback />
        <p className="hand-note">
          {fallbackReason === "motion"
            ? "Showing a still illustration because reduced motion is enabled."
            : "Showing a still illustration because 3D WebGL is unavailable on this device."}
        </p>
      </div>
    );
  }

  return (
    <div className="hand-viewport">
      {status === "loading" && (
        <div className="hand-loading" role="status" aria-live="polite">
          <SignHandFallback />
          <span className="hand-note">Loading 3D view…</span>
        </div>
      )}
      <div
        ref={mountRef}
        className={`hand-mount${status === "ready" ? " is-ready" : ""}`}
      />
    </div>
  );
}
