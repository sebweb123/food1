/*
  Hero master timeline.
  Choreographed, overlapping entrance: heading lines → subtext → image → CTA.
  Initial hidden states are set in CSS (.js …) so there is no FOUC; here we
  animate to the resolved state. Honours prefers-reduced-motion (skip entirely).
*/
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hero = document.querySelector<HTMLElement>("[data-hero]");

if (hero && !reduce) {
  const lines = hero.querySelectorAll<HTMLElement>("[data-hero-heading] .line__inner");

  // GSAP owns the line offset (avoids a CSS translateY% vs gsap yPercent conflict).
  // Reveal the heading (opacity guard) the same frame the lines drop below the mask.
  gsap.set("[data-hero-heading]", { opacity: 1 });
  gsap.set(lines, { yPercent: 110 });

  const tl = gsap.timeline({
    defaults: { ease: "power3.out", duration: 1 },
  });

  tl.fromTo(
    "[data-hero-eyebrow]",
    { y: 14, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.7 },
    0,
  )
    .to(
      lines,
      {
        yPercent: 0,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.1,
      },
      0.12,
    )
    .fromTo(
      "[data-hero-sub]",
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9 },
      "-=0.65",
    )
    .fromTo(
      "[data-hero-img]",
      { clipPath: "inset(100% 0 0 0)", scale: 1.06 },
      { clipPath: "inset(0% 0 0 0)", scale: 1, duration: 1.3, ease: "expo.out" },
      "-=0.95",
    )
    .fromTo(
      "[data-hero-cta]",
      { y: 16, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8 },
      "-=0.5",
    );

  // Gentle continued parallax on the hero image as the page scrolls.
  const img = hero.querySelector<HTMLElement>("[data-hero-img] .media__el");
  if (img) {
    gsap.to(img, {
      yPercent: 8,
      ease: "none",
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }
}
