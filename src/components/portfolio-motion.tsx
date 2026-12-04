"use client";

import { useEffect } from "react";

const interactiveSelector = [
  "a",
  "button",
  "input",
  "select",
  "textarea",
  "summary",
  '[role="button"]',
  '[role="link"]',
  '[contenteditable]:not([contenteditable="false"])',
  '[tabindex]:not([tabindex="-1"])',
].join(",");

export function PortfolioMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const preference =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null;
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    ).filter((element) => !element.closest(interactiveSelector));
    const revealed = new Set<Element>();
    const animations = new Map<Element, Animation[]>();
    const navLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>('.main-nav a[href^="#"]'),
    );
    const sections = navLinks
      .map((link) => document.getElementById(decodeURIComponent(link.hash.slice(1))))
      .filter((section): section is HTMLElement => section !== null);
    const finePointer =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(hover: hover) and (pointer: fine)")
        : null;
    const covers = Array.from(
      document.querySelectorAll<HTMLElement>(".project-image"),
    );
    const tiltProperties = ["--pointer-x", "--pointer-y", "--tilt-x", "--tilt-y"];
    let activeSection: string | null = null;
    let scrolled: boolean | null = null;
    let observer: IntersectionObserver | null = null;
    let frame: number | null = null;
    let tiltFrame: number | null = null;
    let pendingTilt: { element: HTMLElement; x: number; y: number } | null = null;
    let disposed = false;

    const canAnimate = () =>
      !disposed &&
      !preference?.matches &&
      document.visibilityState !== "hidden";

    const cancelAnimations = () => {
      animations.forEach((group) => group.forEach((animation) => animation.cancel()));
      animations.clear();
    };

    // Marks the navigation link of the section crossing the upper part of the viewport.
    const updateActiveSection = (distance: number) => {
      if (sections.length === 0) return;

      const marker = window.innerHeight * 0.4;
      let current: HTMLElement | undefined;
      if (distance > 0 && window.scrollY >= distance - 2) {
        current = sections[sections.length - 1];
      } else {
        current = sections.find((section) => {
          const { top, bottom } = section.getBoundingClientRect();
          return top <= marker && bottom > marker;
        });
      }

      const next = current?.id ?? null;
      if (next === activeSection) return;
      activeSection = next;
      navLinks.forEach((link) => {
        if (next !== null && link.hash === `#${next}`) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    const updateProgress = () => {
      frame = null;
      if (disposed || document.visibilityState === "hidden") return;

      const distance = root.scrollHeight - window.innerHeight;
      const progress =
        distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
      root.style.setProperty("--reading-progress", String(progress));
      updateActiveSection(distance);

      const isScrolled = window.scrollY > 8;
      if (isScrolled !== scrolled) {
        scrolled = isScrolled;
        root.toggleAttribute("data-scrolled", isScrolled);
      }
    };

    // Project covers lean towards the pointer and catch a soft highlight.
    const applyTilt = () => {
      tiltFrame = null;
      if (!pendingTilt) return;
      const { element, x, y } = pendingTilt;
      pendingTilt = null;
      element.style.setProperty("--pointer-x", `${(x * 100).toFixed(1)}%`);
      element.style.setProperty("--pointer-y", `${(y * 100).toFixed(1)}%`);
      element.style.setProperty("--tilt-x", `${((0.5 - y) * 5).toFixed(2)}deg`);
      element.style.setProperty("--tilt-y", `${((x - 0.5) * 7).toFixed(2)}deg`);
    };

    const handleCoverMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !finePointer?.matches || !canAnimate()) return;
      const element = event.currentTarget as HTMLElement;
      const rect = element.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pendingTilt = {
        element,
        x: Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width)),
        y: Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height)),
      };
      if (tiltFrame === null) tiltFrame = window.requestAnimationFrame(applyTilt);
    };

    const resetCover = (element: HTMLElement) => {
      if (pendingTilt?.element === element) pendingTilt = null;
      tiltProperties.forEach((property) => element.style.removeProperty(property));
    };

    const handleCoverLeave = (event: PointerEvent) => {
      resetCover(event.currentTarget as HTMLElement);
    };

    const requestProgress = () => {
      if (frame === null && !disposed && document.visibilityState !== "hidden") {
        frame = window.requestAnimationFrame(updateProgress);
      }
    };

    const observeTargets = () => {
      observer?.disconnect();
      observer = null;

      if (
        !canAnimate() ||
        typeof window.IntersectionObserver !== "function" ||
        typeof Element.prototype.animate !== "function"
      ) {
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          if (!canAnimate()) return;

          entries.forEach((entry) => {
            const activeGroup = animations.get(entry.target);
            if (!entry.isIntersecting) {
              activeGroup?.forEach((animation) => animation.pause());
              return;
            }

            if (revealed.has(entry.target)) {
              activeGroup?.forEach((animation) => {
                if (animation.playState === "paused") animation.play();
              });
              return;
            }

            const element = entry.target as HTMLElement;
            revealed.add(element);

            const requestedDelay = Number(element.dataset.revealDelay ?? 0);
            const delay = Number.isFinite(requestedDelay)
              ? Math.min(140, Math.max(0, requestedDelay))
              : 0;
            const kind = element.dataset.reveal;

            const releaseAnimation = () => {
              animations.delete(element);
              observer?.unobserve(element);
            };

            // Headings: each masked word rises in turn (see RevealWords).
            if (kind === "words") {
              const words = Array.from(
                element.querySelectorAll<HTMLElement>(".reveal-word > span"),
              );
              try {
                const group = words.map((word, index) =>
                  word.animate(
                    [
                      { transform: "translateY(110%)", opacity: 0 },
                      { transform: "translateY(0)", opacity: 1 },
                    ],
                    {
                      duration: 860,
                      delay: delay + index * 70,
                      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                      fill: "backwards",
                    },
                  ),
                );
                if (group.length === 0) {
                  releaseAnimation();
                  return;
                }
                animations.set(element, group);
                const last = group[group.length - 1];
                last.onfinish = releaseAnimation;
                last.oncancel = releaseAnimation;
              } catch {
                releaseAnimation();
              }
              return;
            }

            const keyframes: Keyframe[] =
              kind === "media"
                ? [
                    {
                      opacity: 0.35,
                      transform: "translateY(28px) scale(0.985)",
                      clipPath: "inset(10% 0 0 0 round 18px)",
                    },
                    {
                      opacity: 1,
                      transform: "translateY(0) scale(1)",
                      clipPath: "inset(0% 0 0 0 round 18px)",
                    },
                  ]
                : [
                    {
                      opacity: kind === "copy" ? 0.2 : 0.4,
                      transform:
                        kind === "copy" ? "translateY(18px)" : "translateY(12px)",
                    },
                    { opacity: 1, transform: "translateY(0)" },
                  ];
            const duration = kind === "media" ? 900 : kind === "copy" ? 720 : 600;

            // Base CSS stays visible; only this temporary effect changes it.
            try {
              const animation = element.animate(
                keyframes,
                {
                  duration,
                  delay,
                  easing: "cubic-bezier(0.16, 1, 0.3, 1)",
                  fill: "backwards",
                },
              );

              animations.set(element, [animation]);
              animation.onfinish = releaseAnimation;
              animation.oncancel = releaseAnimation;
            } catch {
              // Partial Web Animations support must leave the content readable.
              observer?.unobserve(element);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
      );

      targets.forEach((element) => {
        if (!revealed.has(element)) observer?.observe(element);
      });
    };

    const handleMotionChange = () => {
      if (!canAnimate()) {
        cancelAnimations();
        covers.forEach(resetCover);
      }
      observeTargets();
    };

    const handleVisibilityChange = () => {
      handleMotionChange();
      if (document.visibilityState === "hidden") {
        if (frame !== null) window.cancelAnimationFrame(frame);
        frame = null;
      } else {
        requestProgress();
      }
    };

    window.addEventListener("scroll", requestProgress, { passive: true });
    window.addEventListener("resize", requestProgress, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    covers.forEach((cover) => {
      cover.addEventListener("pointermove", handleCoverMove);
      cover.addEventListener("pointerleave", handleCoverLeave);
    });

    if (typeof preference?.addEventListener === "function") {
      preference.addEventListener("change", handleMotionChange);
    } else {
      preference?.addListener(handleMotionChange);
    }

    requestProgress();
    observeTargets();

    return () => {
      disposed = true;
      observer?.disconnect();
      cancelAnimations();
      if (frame !== null) window.cancelAnimationFrame(frame);
      if (tiltFrame !== null) window.cancelAnimationFrame(tiltFrame);
      window.removeEventListener("scroll", requestProgress);
      window.removeEventListener("resize", requestProgress);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      covers.forEach((cover) => {
        cover.removeEventListener("pointermove", handleCoverMove);
        cover.removeEventListener("pointerleave", handleCoverLeave);
        resetCover(cover);
      });

      if (typeof preference?.removeEventListener === "function") {
        preference.removeEventListener("change", handleMotionChange);
      } else {
        preference?.removeListener(handleMotionChange);
      }

      root.style.removeProperty("--reading-progress");
      root.removeAttribute("data-scrolled");
      navLinks.forEach((link) => link.removeAttribute("aria-current"));
    };
  }, []);

  return null;
}
