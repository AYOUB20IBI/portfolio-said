"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP } from "@gsap/react";

/** Base curve used everywhere: cubic-bezier(0.22, 1, 0.36, 1) */
export const EASE = "base";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, Draggable, InertiaPlugin, CustomEase, useGSAP);
  CustomEase.create(EASE, "0.22,1,0.36,1");
  gsap.defaults({ ease: EASE, duration: 1 });
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export { gsap, ScrollTrigger, Draggable, useGSAP };
