/*
  Restrained, editorial scroll reveals. Any element marked [data-reveal] rises
  and fades in once, as it enters the viewport. Optional [data-reveal-delay].
  [data-reveal-group] staggers its [data-reveal] children.
  Honours prefers-reduced-motion (no-ops; CSS already shows everything).
*/
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduce) {
  // Standalone reveals
  gsap.utils.toArray<HTMLElement>("[data-reveal]:not([data-reveal-group] [data-reveal])").forEach(
    (el) => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        delay: Number(el.dataset.revealDelay ?? 0),
        scrollTrigger: { trigger: el, start: "top 85%" },
      });
    },
  );

  // Grouped (staggered) reveals
  gsap.utils.toArray<HTMLElement>("[data-reveal-group]").forEach((group) => {
    const items = group.querySelectorAll<HTMLElement>("[data-reveal]");
    gsap.to(items, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.12,
      scrollTrigger: { trigger: group, start: "top 80%" },
    });
  });

  // Optional muted-loop background videos: only autoplay when motion is allowed.
  document.querySelectorAll<HTMLVideoElement>("video[data-video-autoplay]").forEach((v) => {
    v.setAttribute("autoplay", "");
    v.play().catch(() => {
      /* autoplay may be blocked; poster remains. */
    });
  });
}
