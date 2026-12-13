"use client";

import { useEffect, useRef, useState, useMemo, useCallback } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { WHATSAPP } from "./shared/config";
import { Icons } from "./shared/icons";
import { FadeUp, FadeIn } from "./shared/motion";
import { LAND_LAT_TOP, LAND_ROWS, LAND_STEP } from "./worldLand";

const EASE = [0.22, 1, 0.36, 1] as const;

interface GlobeCity {
  name: string;
  lat: number;
  lng: number;
  primary?: boolean;
  /** Which side of the node the label sits on (default right), to keep close neighbours apart. */
  labelSide?: "left" | "right";
  /** Vertical label nudge in px. */
  labelDy?: number;
  country: string;
  timezone: string;
  activeSpecialists: string;
  focus: string;
}

const GLOBE_CITIES: GlobeCity[] = [
  {
    name: "Lagos",
    lat: 6.5244,
    lng: 3.3792,
    primary: true,
    labelSide: "left",
    labelDy: 8,
    country: "Nigeria",
    timezone: "WAT (UTC+1)",
    activeSpecialists: "24/7 Dedicated Operational Desk",
    focus: "Primary care coordination center, clinical dispatch, and emergency escalation.",
  },
  {
    name: "Abuja",
    lat: 9.0765,
    lng: 7.3986,
    labelDy: -6,
    country: "Nigeria",
    timezone: "WAT (UTC+1)",
    activeSpecialists: "Executive Care Wing",
    focus: "VIP home health, executive wellness, and specialist consultations in the capital.",
  },
  {
    name: "London",
    lat: 51.5074,
    lng: -0.1278,
    country: "United Kingdom",
    timezone: "GMT / BST (UTC+0/+1)",
    activeSpecialists: "Diaspora Family Office Support",
    focus: "Seamless overseas oversight for family health, chronic condition monitoring, and instant medical reporting.",
  },
  {
    name: "Houston",
    lat: 29.7604,
    lng: -95.3698,
    country: "United States (Texas)",
    timezone: "CST (UTC-6)",
    activeSpecialists: "Medical Diaspora Coordination",
    focus: "Connecting US-based diaspora professionals with verified in-home clinical care for aging parents in Nigeria.",
  },
  {
    name: "Atlanta",
    lat: 33.749,
    lng: -84.388,
    country: "United States (Georgia)",
    timezone: "EST (UTC-5)",
    activeSpecialists: "Private Client Oversight",
    focus: "Real-time vital sign tracking, scheduled clinical check-ins, and digital TriageSnapshot delivery.",
  },
  {
    name: "Toronto",
    lat: 43.6532,
    lng: -79.3832,
    country: "Canada",
    timezone: "EST (UTC-5)",
    activeSpecialists: "North American Diaspora Desk",
    focus: "Transparent health reporting, medication adherence tracking, and remote consultation scheduling.",
  },
  {
    name: "Doha",
    lat: 25.2854,
    lng: 51.531,
    labelSide: "left",
    country: "Qatar",
    timezone: "AST (UTC+3)",
    activeSpecialists: "Gulf Region Liaison",
    focus: "Direct line for Gulf-based executives managing household healthcare in Nigeria with complete discretion.",
  },
  {
    name: "Dubai",
    lat: 25.2048,
    lng: 55.2708,
    country: "United Arab Emirates",
    timezone: "GST (UTC+4)",
    activeSpecialists: "HNI & Family Office Desk",
    focus: "Executive wellness coordination, private clinical matching, and priority medical logistics.",
  },
  {
    name: "New Delhi",
    lat: 28.6139,
    lng: 77.209,
    country: "India",
    timezone: "IST (UTC+5:30)",
    activeSpecialists: "Specialist Care Bridge",
    focus: "Cross-border medical collaboration, post-treatment recovery oversight, and continuous doctor liaison.",
  },
  {
    name: "Johannesburg",
    lat: -26.2041,
    lng: 28.0473,
    country: "South Africa",
    timezone: "SAST (UTC+2)",
    activeSpecialists: "Pan-African Concierge Desk",
    focus: "Regional healthcare oversight, seamless travel coordination, and structured post-op rehabilitation.",
  },
];

interface ContinentPoint {
  cosPhi: number;
  sinPhi: number;
  lngRad: number;
}

// Continent dot matrix from the Natural Earth land grid (see worldLand.ts)
function generateContinentPoints(): ContinentPoint[] {
  const points: ContinentPoint[] = [];
  LAND_ROWS.forEach((row, r) => {
    const phi = ((LAND_LAT_TOP - (r + 0.5) * LAND_STEP) * Math.PI) / 180;
    const cosPhi = Math.cos(phi);
    const sinPhi = Math.sin(phi);
    for (let h = 0; h < row.length; h++) {
      const nibble = parseInt(row[h], 16);
      if (!nibble) continue;
      for (let bit = 0; bit < 4; bit++) {
        if (!(nibble & (8 >> bit))) continue;
        const lng = -180 + (h * 4 + bit + 0.5) * LAND_STEP;
        points.push({ cosPhi, sinPhi, lngRad: (lng * Math.PI) / 180 });
      }
    }
  });
  return points;
}

/** Globe radius as a share of the canvas; leaves room for the atmosphere halo (1.22R). */
const GLOBE_RADIUS_FACTOR = 0.4;
/** Seconds the intro reveal takes once the globe scrolls into view. */
const INTRO_DURATION = 1.8;
/** Light direction in screen space (x right, y down, z toward the viewer): upper left, in front. */
const LIGHT = (() => {
  const v = [-0.55, -0.5, 0.67];
  const len = Math.hypot(v[0], v[1], v[2]);
  return [v[0] / len, v[1] / len, v[2] / len] as const;
})();
/** Continent dots are batched into this many brightness levels (one fill per level). */
const SHADE_LEVELS = 6;
const PRIMARY_CITY = GLOBE_CITIES.find((c) => c.primary);

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export default function GlobalReach() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduce = !!useReducedMotion();
  const [modalCity, setModalCity] = useState<string | null>(null);
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);

  const hoveredCityRef = useRef<string | null>(null);
  const modalCityRef = useRef<string | null>(null);
  const reduceRef = useRef(reduce);

  useEffect(() => {
    hoveredCityRef.current = hoveredCity;
  }, [hoveredCity]);

  useEffect(() => {
    modalCityRef.current = modalCity;
  }, [modalCity]);

  useEffect(() => {
    reduceRef.current = reduce;
  }, [reduce]);

  // Globe rotation state (centered on Nigeria / Atlantic hemisphere initially)
  const rotXRef = useRef(-0.1);
  const rotYRef = useRef(0.18);
  const targetRotXRef = useRef<number | null>(null);
  const targetRotYRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);
  const isHoveredRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  /** Radius drawn last frame, so hover hit-testing matches the intro scale. */
  const globeRadiusRef = useRef(0);
  const AUTO_ROTATE_SPEED = 0.0072;

  const continentPoints = useMemo(() => generateContinentPoints(), []);

  // Smoothly bring a selected city to the front of the globe
  const focusOnCity = useCallback((cityName: string) => {
    const city = GLOBE_CITIES.find((c) => c.name === cityName);
    if (!city) return;
    const target = -(city.lng * Math.PI) / 180;
    // Equivalent angle closest to the current rotation, so it never spins the long way round
    targetRotXRef.current = target + Math.PI * 2 * Math.round((rotXRef.current - target) / (Math.PI * 2));
    targetRotYRef.current = Math.max(-0.85, Math.min(0.85, -(city.lat * Math.PI) / 180));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;
    /** `time` when the intro started; null until the globe is properly in view. */
    let introStart: number | null = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    let isVisible = false;

    const render = () => {
      if (!isVisible) return;
      time += 0.016;
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const centerX = width / 2;
      const centerY = height / 2;

      ctx.clearRect(0, 0, width, height);

      // --- Intro: nothing until in view, then the globe grows in, whirls, and reveals its land ---
      if (!reduceRef.current && introStart === null) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }
      const intro = reduceRef.current ? 1 : clamp01((time - (introStart ?? 0)) / INTRO_DURATION);
      const introEase = easeOutCubic(intro);
      const cityReveal = easeOutCubic(clamp01((intro - 0.6) / 0.4));
      const globeRadius = Math.min(width, height) * GLOBE_RADIUS_FACTOR * (0.86 + 0.14 * introEase);
      globeRadiusRef.current = globeRadius;

      // Rotation: city focus > drag > auto-rotate (fast whirl decelerating to cruise during the intro)
      if (targetRotXRef.current !== null && targetRotYRef.current !== null) {
        rotXRef.current += (targetRotXRef.current - rotXRef.current) * 0.08;
        rotYRef.current += (targetRotYRef.current - rotYRef.current) * 0.08;

        if (
          Math.abs(targetRotXRef.current - rotXRef.current) < 0.002 &&
          Math.abs(targetRotYRef.current - rotYRef.current) < 0.002
        ) {
          targetRotXRef.current = null;
          targetRotYRef.current = null;
        }
      } else if (!isDraggingRef.current && !modalCityRef.current && !reduceRef.current) {
        rotXRef.current += AUTO_ROTATE_SPEED * (1 + 5 * (1 - introEase));
      }

      const rotX = rotXRef.current;
      const rotY = rotYRef.current;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);

      const project3D = (
        lat: number,
        lng: number,
        rFactor = 1
      ): { x: number; y: number; z: number; visible: boolean } => {
        const phi = (lat * Math.PI) / 180;
        const theta = (lng * Math.PI) / 180 + rotX;
        const r = globeRadius * rFactor;
        const x0 = r * Math.cos(phi) * Math.sin(theta);
        const y0 = -r * Math.sin(phi);
        const z0 = r * Math.cos(phi) * Math.cos(theta);
        const y = y0 * cosY - z0 * sinY;
        const z = y0 * sinY + z0 * cosY;
        return { x: centerX + x0, y: centerY + y, z: z / globeRadius, visible: z > -0.05 };
      };

      // 1. Atmosphere: a soft teal halo just outside the limb, gently breathing
      const breathe = 0.85 + 0.15 * Math.sin(time * 0.9);
      const atmosphere = ctx.createRadialGradient(centerX, centerY, globeRadius * 0.92, centerX, centerY, globeRadius * 1.22);
      atmosphere.addColorStop(0, `rgba(0, 185, 157, ${0.42 * breathe * introEase})`);
      atmosphere.addColorStop(0.35, `rgba(0, 229, 255, ${0.16 * breathe * introEase})`);
      atmosphere.addColorStop(1, "rgba(0, 229, 255, 0)");
      ctx.fillStyle = atmosphere;
      ctx.beginPath();
      ctx.arc(centerX, centerY, globeRadius * 1.22, 0, Math.PI * 2);
      ctx.fill();

      // 2. Ocean sphere (Triage Luxury Navy), fading in with the intro
      ctx.globalAlpha = 0.15 + 0.85 * introEase;
      const sphereGrad = ctx.createRadialGradient(
        centerX - globeRadius * 0.35,
        centerY - globeRadius * 0.35,
        globeRadius * 0.1,
        centerX,
        centerY,
        globeRadius
      );
      sphereGrad.addColorStop(0, "#084b77");
      sphereGrad.addColorStop(0.45, "#02385a");
      sphereGrad.addColorStop(0.85, "#012644");
      sphereGrad.addColorStop(1, "#00172c");

      ctx.beginPath();
      ctx.arc(centerX, centerY, globeRadius, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();

      // Night side: darken the hemisphere facing away from the light
      const shade = ctx.createLinearGradient(
        centerX + LIGHT[0] * globeRadius,
        centerY + LIGHT[1] * globeRadius,
        centerX - LIGHT[0] * globeRadius,
        centerY - LIGHT[1] * globeRadius
      );
      shade.addColorStop(0, "rgba(0, 8, 20, 0)");
      shade.addColorStop(0.5, "rgba(0, 8, 20, 0.15)");
      shade.addColorStop(1, "rgba(0, 6, 16, 0.6)");
      ctx.fillStyle = shade;
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.save();
      ctx.beginPath();
      ctx.arc(centerX, centerY, globeRadius, 0, Math.PI * 2);
      ctx.clip();

      // 3. Latitude & longitude graticule
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.05 * introEase})`;
      ctx.lineWidth = 1;
      const strokeLine = (pts: { x: number; y: number; visible: boolean }[]) => {
        ctx.beginPath();
        let first = true;
        for (const pt of pts) {
          if (!pt.visible) {
            first = true;
            continue;
          }
          if (first) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
          first = false;
        }
        ctx.stroke();
      };
      for (let lat = -60; lat <= 60; lat += 30) {
        const pts = [];
        for (let lng = -180; lng <= 180; lng += 8) pts.push(project3D(lat, lng));
        strokeLine(pts);
      }
      for (let lng = -180; lng < 180; lng += 45) {
        const pts = [];
        for (let lat = -80; lat <= 80; lat += 6) pts.push(project3D(lat, lng));
        strokeLine(pts);
      }

      // 4. Continent dots: lit by LIGHT (day/night), revealed from the limb inwards during the intro.
      // Dots are bucketed by brightness so each level is a single fill.
      const shadePaths = Array.from({ length: SHADE_LEVELS }, () => new Path2D());
      const highlightPath = new Path2D();
      for (let i = 0; i < continentPoints.length; i++) {
        const cp = continentPoints[i];
        const theta = cp.lngRad + rotX;
        const cosTheta = Math.cos(theta);
        const sinTheta = Math.sin(theta);

        const x0 = globeRadius * cp.cosPhi * sinTheta;
        const y0 = -globeRadius * cp.sinPhi;
        const z0 = globeRadius * cp.cosPhi * cosTheta;
        const y = y0 * cosY - z0 * sinY;
        const zNorm = (y0 * sinY + z0 * cosY) / globeRadius;
        if (zNorm <= 0) continue;

        const reveal = intro >= 1 ? 1 : easeOutCubic(clamp01((intro - zNorm * 0.55) / 0.45));
        const size = (1.15 + zNorm * 1.35) * reveal;
        if (size < 0.15) continue;

        const px = centerX + x0;
        const py = centerY + y;
        const light = (x0 / globeRadius) * LIGHT[0] + (y / globeRadius) * LIGHT[1] + zNorm * LIGHT[2];
        const lit = 0.22 + 0.78 * clamp01(light);
        const level = Math.min(SHADE_LEVELS - 1, Math.floor(lit * SHADE_LEVELS));

        shadePaths[level].moveTo(px + size, py);
        shadePaths[level].arc(px, py, size, 0, Math.PI * 2);

        if (light > 0.72 && reveal >= 1) {
          highlightPath.moveTo(px + size * 0.5, py);
          highlightPath.arc(px, py, size * 0.5, 0, Math.PI * 2);
        }
      }
      for (let level = 0; level < SHADE_LEVELS; level++) {
        const t = (level + 0.5) / SHADE_LEVELS;
        // Deep teal on the night side -> bright mint on the day side
        const r = Math.round(0 + 40 * t);
        const g = Math.round(95 + 135 * t);
        const b = Math.round(105 + 80 * t);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${0.45 + 0.5 * t})`;
        ctx.fill(shadePaths[level]);
      }
      ctx.fillStyle = "rgba(166, 210, 0, 0.6)";
      ctx.fill(highlightPath);

      ctx.restore();

      // 5. Glass reflection and rim light
      const specGrad = ctx.createLinearGradient(
        centerX - globeRadius * 0.8,
        centerY - globeRadius * 0.8,
        centerX + globeRadius * 0.6,
        centerY + globeRadius * 0.6
      );
      specGrad.addColorStop(0, `rgba(255, 255, 255, ${0.18 * introEase})`);
      specGrad.addColorStop(0.35, "rgba(255, 255, 255, 0.02)");
      specGrad.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.save();
      ctx.beginPath();
      ctx.arc(centerX, centerY, globeRadius, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = specGrad;
      ctx.fill();
      ctx.strokeStyle = `rgba(0, 185, 157, ${0.4 * introEase})`;
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.restore();

      // 6. Lagos beacon: a light beam rising from HQ, with a particle travelling up it
      if (PRIMARY_CITY && cityReveal > 0) {
        const base = project3D(PRIMARY_CITY.lat, PRIMARY_CITY.lng);
        if (base.z > 0.02) {
          const fade = Math.min(1, base.z * 2.2) * cityReveal;
          const beamLength = (0.26 + 0.05 * Math.sin(time * 2.2)) * cityReveal;
          const tip = project3D(PRIMARY_CITY.lat, PRIMARY_CITY.lng, 1 + beamLength);

          const halo = ctx.createRadialGradient(base.x, base.y, 0, base.x, base.y, 18);
          halo.addColorStop(0, `rgba(201, 226, 101, ${0.45 * fade})`);
          halo.addColorStop(1, "rgba(201, 226, 101, 0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(base.x, base.y, 18, 0, Math.PI * 2);
          ctx.fill();

          const beam = ctx.createLinearGradient(base.x, base.y, tip.x, tip.y);
          beam.addColorStop(0, `rgba(201, 226, 101, ${0.95 * fade})`);
          beam.addColorStop(1, "rgba(201, 226, 101, 0)");
          ctx.strokeStyle = beam;
          ctx.lineCap = "round";
          ctx.globalAlpha = 0.3;
          ctx.lineWidth = 7;
          ctx.beginPath();
          ctx.moveTo(base.x, base.y);
          ctx.lineTo(tip.x, tip.y);
          ctx.stroke();
          ctx.globalAlpha = 1;
          ctx.lineWidth = 2;
          ctx.stroke();
          ctx.lineCap = "butt";

          const p = (time * 0.9) % 1;
          ctx.fillStyle = `rgba(255, 255, 255, ${(1 - p) * fade})`;
          ctx.beginPath();
          ctx.arc(base.x + (tip.x - base.x) * p, base.y + (tip.y - base.y) * p, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 7. City nodes, radar rings & labels (drawn last so labels sit above the glass)
      if (cityReveal > 0) {
        GLOBE_CITIES.forEach((city, cityIdx) => {
          const pt = project3D(city.lat, city.lng);
          if (pt.z <= 0.05) return;

          const isHovered = hoveredCityRef.current === city.name;
          const isSelected = modalCityRef.current === city.name;
          const alpha = Math.min(1, pt.z * 1.4) * cityReveal;
          // HQ rings in lime, everyone else in teal
          const ringRgb = isHovered || city.primary ? "201, 226, 101" : "0, 185, 157";

          // Pulsing radar ring(s): the HQ gets two, staggered
          const ringCount = city.primary ? 2 : 1;
          for (let k = 0; k < ringCount; k++) {
            const pulsePhase = (time * 1.6 + cityIdx * 0.22 + k * 0.5) % 1;
            const pulseRadius = (isHovered || city.primary ? 6 : 4) + pulsePhase * (city.primary ? 20 : 14);
            const ringAlpha = (1 - pulsePhase) * pt.z * (isHovered ? 0.95 : 0.6) * cityReveal;
            ctx.strokeStyle = `rgba(${ringRgb}, ${ringAlpha})`;
            ctx.lineWidth = isHovered ? 1.8 : 1.2;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, pulseRadius, 0, Math.PI * 2);
            ctx.stroke();
          }

          // Static outer node ring
          ctx.strokeStyle = isHovered ? "#c9e265" : `rgba(${ringRgb}, ${alpha * 0.9})`;
          ctx.lineWidth = isHovered ? 2 : 1.4;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, isHovered ? 5.5 : city.primary ? 4.8 : 3.8, 0, Math.PI * 2);
          ctx.stroke();

          // Core bright node center
          ctx.fillStyle = isHovered ? "#ffffff" : isSelected ? "#c9e265" : `rgba(255, 255, 255, ${alpha})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, isHovered ? 3.2 : 2.2, 0, Math.PI * 2);
          ctx.fill();

          // City label badge
          if (pt.z > 0.22 || isHovered) {
            ctx.globalAlpha = cityReveal;
            ctx.font = `700 ${isHovered ? 12 : 11}px Raleway, sans-serif`;
            const text = city.name;
            const textWidth = ctx.measureText(text).width;
            const pillX = city.labelSide === "left" ? pt.x - 12 - textWidth : pt.x + 8;
            const pillY = pt.y - 8 + (city.labelDy ?? 0);

            ctx.fillStyle = isHovered ? "rgba(2, 56, 90, 0.95)" : "rgba(1, 38, 68, 0.88)";
            ctx.strokeStyle = isHovered ? "#c9e265" : "rgba(0, 185, 157, 0.5)";
            ctx.lineWidth = 1;

            ctx.beginPath();
            ctx.roundRect(pillX - 4, pillY - 11, textWidth + 8, 16, 4);
            ctx.fill();
            ctx.stroke();

            ctx.fillStyle = isHovered ? "#c9e265" : "#ffffff";
            ctx.fillText(text, pillX, pillY + 1);
            ctx.globalAlpha = 1;
          }
        });
      }

      animationFrameId = requestAnimationFrame(render);
    };

    // Pause the render loop entirely while the canvas is off-screen
    const observer = new IntersectionObserver(
      ([entry]) => {
        const wasVisible = isVisible;
        isVisible = entry.isIntersecting;
        if (isVisible && !wasVisible) {
          render();
        } else if (!isVisible && animationFrameId) {
          cancelAnimationFrame(animationFrameId);
        }
      },
      { rootMargin: "150px" }
    );
    observer.observe(canvas);

    // Start the intro once a good part of the globe is actually on screen
    const introObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && introStart === null) {
          introStart = time;
          introObserver.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    introObserver.observe(canvas);

    return () => {
      observer.disconnect();
      introObserver.disconnect();
      window.removeEventListener("resize", resize);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [continentPoints]);

  // Pointer drag event handlers for full 3D orbital control
  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    isDraggingRef.current = true;
    targetRotXRef.current = null;
    targetRotYRef.current = null;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDraggingRef.current) {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const globeRadius = globeRadiusRef.current;
      const cosY = Math.cos(rotYRef.current);
      const sinY = Math.sin(rotYRef.current);

      let found: string | null = null;
      for (const city of GLOBE_CITIES) {
        const phi = (city.lat * Math.PI) / 180;
        const theta = (city.lng * Math.PI) / 180 + rotXRef.current;
        const x0 = globeRadius * Math.cos(phi) * Math.sin(theta);
        const y0 = -globeRadius * Math.sin(phi);
        const z0 = globeRadius * Math.cos(phi) * Math.cos(theta);
        const y = y0 * cosY - z0 * sinY;
        const z = y0 * sinY + z0 * cosY;

        if (z > 0 && Math.hypot(mouseX - (centerX + x0), mouseY - (centerY + y)) < 18) {
          found = city.name;
          break;
        }
      }
      if (found !== hoveredCityRef.current) {
        hoveredCityRef.current = found;
        setHoveredCity(found);
      }
      return;
    }

    const deltaX = e.clientX - lastPointerRef.current.x;
    const deltaY = e.clientY - lastPointerRef.current.y;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };

    rotXRef.current += deltaX * 0.007;
    rotYRef.current = Math.max(-0.85, Math.min(0.85, rotYRef.current + deltaY * 0.007));
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const handleCanvasClick = () => {
    const target = hoveredCityRef.current || hoveredCity;
    if (target) {
      setModalCity(target);
      focusOnCity(target);
    }
  };

  const selectedCity = GLOBE_CITIES.find((c) => c.name === modalCity);

  return (
    <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 border-b border-slate-100">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-[#eef3f8]" />
      <motion.div
        animate={reduce ? undefined : { x: [0, 22, 0], y: [0, -18, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        style={{ willChange: "transform" }}
        className="absolute right-[-8%] top-[6%] h-80 w-80 rounded-full bg-[#02385a]/[0.06] blur-[120px]"
      />
      <motion.div
        animate={reduce ? undefined : { x: [0, -18, 0], y: [0, 18, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        style={{ willChange: "transform" }}
        className="absolute left-[-6%] bottom-[-8%] h-80 w-80 rounded-full bg-[#00b99d]/[0.08] blur-[120px]"
      />

      <div className="relative max-w-7xl mx-auto">
        <FadeUp className="text-center mb-12 sm:mb-14">
          <div className="inline-flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[2px] bg-triage-teal" />
            <p className="text-triage-navy font-raleway font-bold text-xs sm:text-sm tracking-[0.22em] uppercase">
              Global Reach
            </p>
            <div className="w-8 h-[2px] bg-triage-teal" />
          </div>
          <h2
            className="font-raleway font-extrabold leading-[1.15] mx-auto mb-5 tracking-tight text-3xl sm:text-4xl lg:text-5xl text-triage-navy"
            style={{ maxWidth: 680 }}
          >
            Supporting clients across continents.
          </h2>
          <p className="text-slate-700 text-base sm:text-lg max-w-2xl mx-auto font-nunito font-medium leading-relaxed">
            Many of our clients live in London, Houston, Atlanta, Dubai, or Toronto while coordinating care for parents and family in Nigeria. TriageConcierge seamlessly bridges that distance.
          </p>
        </FadeUp>

        <FadeIn className="flex flex-col items-center">
          <p className="mb-6 font-nunito text-xs sm:text-sm tracking-wider uppercase text-slate-500 font-semibold flex items-center gap-2">
            <span>Interactive 3D Sphere &middot; Drag to rotate &middot; Click any city node</span>
          </p>

          {/* 3D Canvas Interactive Globe Container */}
          <div className="relative w-full max-w-[420px] sm:max-w-[520px] aspect-square flex items-center justify-center">
            {/* Outer ambient glow backlight */}

            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onMouseEnter={() => {
                isHoveredRef.current = true;
              }}
              onMouseLeave={() => {
                isHoveredRef.current = false;
                setHoveredCity(null);
              }}
              onClick={handleCanvasClick}
              className={`relative z-10 w-full h-full cursor-${hoveredCity ? "pointer" : "grab active:cursor-grabbing"} touch-none select-none`}
              style={{ width: "100%", height: "100%" }}
            />
          </div>

          {/* Interactive City Selector Pills */}
          <div className="flex flex-wrap gap-2.5 justify-center mt-10 max-w-4xl">
            {GLOBE_CITIES.map((city) => {
              const isSelected = selectedCity?.name === city.name;
              return (
                <button
                  key={city.name}
                  type="button"
                  onClick={() => {
                    setModalCity(city.name);
                    focusOnCity(city.name);
                  }}
                  onMouseEnter={() => {
                    hoveredCityRef.current = city.name;
                    setHoveredCity(city.name);
                  }}
                  onMouseLeave={() => {
                    hoveredCityRef.current = null;
                    setHoveredCity(null);
                  }}
                  className={`group flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full border transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-triage-teal ${
                    city.primary
                      ? "bg-triage-navy text-white border-triage-navy shadow-md"
                      : isSelected
                      ? "bg-triage-teal text-white border-triage-teal shadow-md"
                      : "bg-white text-slate-700 border-slate-200 hover:border-triage-teal/50 hover:bg-slate-50"
                  }`}
                >
                  <div
                    className={`w-2.5 h-2.5 rounded-full flex-shrink-0 transition-transform duration-200 group-hover:scale-125 ${
                      city.primary ? "bg-triage-lime" : "bg-triage-teal"
                    }`}
                  />
                  <span className="text-xs sm:text-sm font-bold font-raleway">
                    {city.name}
                  </span>
                </button>
              );
            })}
          </div>
        </FadeIn>
      </div>

      {/* City Detail Telemetry Modal */}
      <AnimatePresence>
        {selectedCity && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCity.name} coordination details`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 backdrop-blur-md px-5 sm:px-6"
            onClick={() => setModalCity(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.35, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl border border-slate-100"
            >
              <div className="relative overflow-hidden bg-gradient-to-br from-[#02385a] to-[#012644] p-7 sm:p-8">
                {!reduce && (
                  <motion.div
                    animate={{ x: ["-30%", "130%"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                  />
                )}
                <div className="relative flex items-start justify-between">
                  <div>
                    <span className="inline-block font-raleway font-bold text-xs tracking-wider uppercase text-triage-lime mb-1.5">
                      {selectedCity.primary ? "Care Coordination Center" : "International Care Corridor"}
                    </span>
                    <h3 className="font-raleway font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                      {selectedCity.name}
                    </h3>
                    <p className="text-white/80 text-xs sm:text-sm font-nunito mt-0.5">{selectedCity.country}</p>
                  </div>
                  <motion.button
                    onClick={() => setModalCity(null)}
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 400, damping: 18 }}
                    className="text-white/80 hover:text-white p-1 rounded-full bg-white/10"
                    aria-label="Close"
                  >
                    <Icons.Close />
                  </motion.button>
                </div>
              </div>

              <div className="p-7 sm:p-8 flex flex-col gap-5">
                <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div>
                    <p className="text-slate-400 text-[11px] font-bold uppercase tracking-wider font-raleway">Time Zone</p>
                    <p className="text-triage-navy text-xs sm:text-sm font-bold font-nunito mt-0.5">{selectedCity.timezone}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-[11px] font-bold uppercase tracking-wider font-raleway">Coverage Status</p>
                    <p className="text-triage-teal text-xs sm:text-sm font-bold font-nunito mt-0.5 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-triage-teal" />
                      Active 24/7
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-wider font-raleway mb-1.5">
                    Operational Focus
                  </p>
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-nunito">
                    {selectedCity.focus}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <a
                    href={WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-triage-navy hover:bg-triage-navy/90 text-white font-raleway font-bold text-sm px-6 py-3.5 transition shadow-md hover:shadow-lg"
                  >
                    <span>Coordinate Care in {selectedCity.name}</span>
                    <Icons.ArrowRight />
                  </a>
                  <button
                    type="button"
                    onClick={() => setModalCity(null)}
                    className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-bold font-raleway transition"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}