import { lazy, Suspense, useEffect, useState, type RefObject } from "react";
import { computeSlots, type Slot } from "./layout";

// The 3D scene (three.js etc.) is split into its own file and only downloaded
// after the hero text is on screen, so it never slows down the first paint.
const HeroScene = lazy(() => import("./HeroScene"));

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

function useMedia(query: string) {
  const [match, setMatch] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setMatch(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, [query]);
  return match;
}

/**
 * Six floating 3D objects for the home hero.
 * Without WebGL the hero simply shows as it always has (no 3D layer).
 * With "reduce motion" turned on, the objects appear in a still composition.
 */
export default function HeroObjects({ sectionRef }: { sectionRef: RefObject<HTMLElement> }) {
  const [supported] = useState(() => typeof window !== "undefined" && hasWebGL());
  const reduceMotion = useMedia("(prefers-reduced-motion: reduce)");
  const finePointer = useMedia("(pointer: fine)");
  const [layout, setLayout] = useState<{ slots: Slot[]; width: number; height: number } | null>(null);
  const [section, setSection] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !supported) return;
    setSection(el);
    let raf = 0;
    const measure = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const slots = computeSlots(el);
        if (slots) setLayout({ slots, width: el.clientWidth, height: el.clientHeight });
      });
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    // the hero text animates in, so re-measure once it has settled
    const timers = [0, 900, 1700].map((d) => window.setTimeout(measure, d));
    document.fonts?.ready.then(measure).catch(() => {});
    return () => {
      ro.disconnect();
      timers.forEach(clearTimeout);
      cancelAnimationFrame(raf);
    };
  }, [sectionRef, supported]);

  if (!supported || !section || !layout) return null;

  return (
    <Suspense fallback={null}>
      <HeroScene
        section={section}
        slots={layout.slots}
        size={{ width: layout.width, height: layout.height }}
        animate={!reduceMotion}
        allowDrag={finePointer && !reduceMotion}
      />
    </Suspense>
  );
}
