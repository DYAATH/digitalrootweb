"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const motion = {
  desktop: "(min-width: 880px) and (prefers-reduced-motion: no-preference)",
  pointer: "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  reveal: .68,
  stagger: .085,
  scrub: .55,
  ease: "power3.out",
};

function bindSpotlight(card: HTMLElement) {
  const listeners = new AbortController();
  let frame = 0;

  function point(event: PointerEvent) {
    if (event.pointerType === "touch") return;
    const { clientX, clientY } = event;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const { left, top, width, height } = card.getBoundingClientRect();
      if (!width || !height) return;
      const x = Math.max(0, Math.min(1, (clientX - left) / width));
      const y = Math.max(0, Math.min(1, (clientY - top) / height));
      card.style.setProperty("--spot-x", `${x * 100}%`);
      card.style.setProperty("--spot-y", `${y * 100}%`);
      card.style.setProperty("--art-x", `${(x - .5) * 14}px`);
      card.style.setProperty("--art-y", `${(y - .5) * 10}px`);
      card.style.setProperty("--art-tilt", `${(x - .5) * 5}deg`);
      card.dataset.lit = "";
    });
  }

  function leave() {
    cancelAnimationFrame(frame);
    delete card.dataset.lit;
  }

  const options = { passive: true, signal: listeners.signal };
  card.addEventListener("pointerenter", point, options);
  card.addEventListener("pointermove", point, options);
  card.addEventListener("pointerleave", leave, options);
  card.addEventListener("pointercancel", leave, options);

  return () => {
    listeners.abort();
    leave();
    for (const key of ["--spot-x", "--spot-y", "--art-x", "--art-y", "--art-tilt"]) card.style.removeProperty(key);
  };
}

async function runScrollMotion(main: HTMLElement, target: AbortSignal) {
  const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
  if (target.aborted) return;
  gsap.registerPlugin(ScrollTrigger);

  const context = gsap.context(() => {
    const hero = main.querySelector(".hero");
    const field = hero?.querySelector(".root-field");
    const light = hero?.querySelector(".root-light");
    const traces = hero?.querySelectorAll("[data-root-trace]");
    if (hero && field && light && traces?.length) {
      const travel = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: hero, start: "top 74px", end: "bottom 30%", scrub: motion.scrub },
      });
      travel.fromTo(field, { y: 0, scale: 1 }, { x: -38, y: 98, scale: 1.085 }, 0);
      travel.fromTo(light, { x: 0, y: 0, scale: 1 }, { x: -75, y: 116, scale: .82, opacity: .48 }, 0);
      travel.fromTo(traces, { strokeDashoffset: .86 }, { strokeDashoffset: 0, stagger: .1 }, 0);
    }

    const thread = main.querySelector(".purpose-thread");
    if (thread) {
      gsap.fromTo(thread, { xPercent: 14, opacity: .38 }, {
        xPercent: 0, opacity: 1, ease: "none",
        scrollTrigger: { trigger: thread, start: "top 95%", end: "top 53%", scrub: motion.scrub },
      });
    }

    const echo = main.querySelector(".ecosystem-art");
    if (echo) {
      gsap.fromTo(echo, { x: 42, opacity: .45 }, {
        x: 0, opacity: 1, ease: "none",
        scrollTrigger: { trigger: echo, start: "top 95%", end: "top 58%", scrub: motion.scrub },
      });
    }

    for (const heading of main.querySelectorAll("[data-title-reveal]")) {
      gsap.from(heading, {
        y: 23, clipPath: "inset(0 0 24% 0)", duration: motion.reveal, ease: motion.ease,
        scrollTrigger: { trigger: heading, start: "top 92%", once: true },
      });
    }

    for (const art of main.querySelectorAll("[data-product-visual]")) {
      const card = art.closest("[data-spotlight]");
      const scene = gsap.timeline({
        defaults: { duration: motion.reveal, ease: motion.ease },
        scrollTrigger: { trigger: card ?? art, start: "top 87%", once: true },
      });
      if (card) scene.from(art, {
        y: 46, scale: .87, opacity: .7, clipPath: "inset(10% 5% 11%)",
      }, 0);

      const phones = art.querySelectorAll(".phone-frame");
      if (phones.length) scene.from(phones, { y: 39, stagger: motion.stagger, clearProps: "transform" }, .04);

      const route = art.querySelector(".learning-route");
      if (route) {
        scene.fromTo(route, { strokeDasharray: "1 1", strokeDashoffset: .84 }, { strokeDashoffset: 0 }, .12);
        scene.from(art.querySelectorAll(".learning-nodes circle"), { opacity: .25, stagger: motion.stagger, duration: .35 }, .17);
      }

      const signals = art.querySelector(".signal-stack");
      if (signals) scene.from(signals.children, { y: 35, opacity: .42, stagger: motion.stagger, clearProps: "transform" }, .09);
    }

    for (const group of main.querySelectorAll(".principles, .capability-diagrams")) {
      gsap.from(group.children, {
        y: 25, opacity: .72, stagger: motion.stagger, duration: motion.reveal, ease: motion.ease,
        scrollTrigger: { trigger: group, start: "top 88%", once: true },
      });
    }
  }, main);

  target.addEventListener("abort", () => context.revert(), { once: true });
}

export function ExperienceMotion() {
  const path = usePathname();
  useEffect(() => {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const update = () => header.toggleAttribute("data-scrolled", window.scrollY > 28);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    const main = document.querySelector<HTMLElement>("main");
    if (!main) return;
    const scrollPreference = window.matchMedia(motion.desktop);
    const pointerPreference = window.matchMedia(motion.pointer);
    const cards = [...main.querySelectorAll<HTMLElement>("[data-spotlight]")];
    let session: AbortController | undefined;
    let pointerCleanup: (() => void)[] = [];

    function updateScrollMotion() {
      session?.abort();
      if (!scrollPreference.matches || !main) return;
      session = new AbortController();
      void runScrollMotion(main, session.signal).catch(() => {
        // El contenido y las escenas estáticas se renderizan antes de cargar GSAP.
      });
    }

    function updatePointerMotion() {
      pointerCleanup.forEach((cleanup) => cleanup());
      pointerCleanup = pointerPreference.matches ? cards.map(bindSpotlight) : [];
    }

    updateScrollMotion();
    updatePointerMotion();
    scrollPreference.addEventListener("change", updateScrollMotion);
    pointerPreference.addEventListener("change", updatePointerMotion);

    return () => {
      session?.abort();
      pointerCleanup.forEach((cleanup) => cleanup());
      scrollPreference.removeEventListener("change", updateScrollMotion);
      pointerPreference.removeEventListener("change", updatePointerMotion);
    };
  }, [path]);
  return null;
}
