"use client";

import { useEffect } from "react";

export default function Interactions() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    const updateProgress = () => {
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      root.style.setProperty("--scroll-progress", `${distance > 0 ? window.scrollY / distance : 0}`);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });

    if (reducedMotion) {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((item) => {
        item.dataset.visible = "true";
      });
      return () => window.removeEventListener("scroll", updateProgress);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.visible = "true";
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -9%", threshold: 0.12 },
    );

    const revealItems = document.querySelectorAll<HTMLElement>("[data-reveal]");
    revealItems.forEach((item) => observer.observe(item));

    const interactiveCards = document.querySelectorAll<HTMLElement>("[data-tilt]");
    const cleanups: Array<() => void> = [];

    interactiveCards.forEach((card) => {
      const move = (event: PointerEvent) => {
        const bounds = card.getBoundingClientRect();
        const x = event.clientX - bounds.left;
        const y = event.clientY - bounds.top;
        const rotateX = ((y / bounds.height) - 0.5) * -3;
        const rotateY = ((x / bounds.width) - 0.5) * 3;

        card.style.setProperty("--pointer-x", `${x}px`);
        card.style.setProperty("--pointer-y", `${y}px`);
        card.style.setProperty("--rotate-x", `${rotateX}deg`);
        card.style.setProperty("--rotate-y", `${rotateY}deg`);
      };
      const leave = () => {
        card.style.setProperty("--rotate-x", "0deg");
        card.style.setProperty("--rotate-y", "0deg");
      };

      card.addEventListener("pointermove", move);
      card.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        card.removeEventListener("pointermove", move);
        card.removeEventListener("pointerleave", leave);
      });
    });

    return () => {
      observer.disconnect();
      cleanups.forEach((cleanup) => cleanup());
      window.removeEventListener("scroll", updateProgress);
    };
  }, []);

  return null;
}
