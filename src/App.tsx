import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import { useEffect } from "react";
import { Design } from "./components/Design";
import { Exterior } from "./components/Exterior";
import { FinalSection } from "./components/FinalSection";
import { Footer } from "./components/Footer";
import { Gallery } from "./components/Gallery";
import { Hero } from "./components/Hero";
import { Interior } from "./components/Interior";
import { Navbar } from "./components/Navbar";
import { Performance } from "./components/Performance";
import { gsap, MOTION_OK, ScrollTrigger, setLenis } from "./lib/motion";

/** Lenis drives the scroll and GSAP's ticker drives Lenis, so there is one loop. */
function useSmoothScroll() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(MOTION_OK, () => {
      const lenis = new Lenis({ lerp: 0.105, wheelMultiplier: 0.95 });
      const tick = (time: number) => lenis.raf(time * 1000);

      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(lenis);

      return () => {
        setLenis(null);
        gsap.ticker.remove(tick);
        gsap.ticker.lagSmoothing(500, 33);
        lenis.destroy();
      };
    });

    // Text metrics change once the fonts are in, so measure again
    let alive = true;
    document.fonts.ready.then(() => alive && ScrollTrigger.refresh());

    return () => {
      alive = false;
      mm.revert();
    };
  }, []);
}

export default function App() {
  useSmoothScroll();

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#performance"
        className="type-label fixed top-3 left-3 z-(--z-dialog) -translate-y-24 bg-giallo px-5 py-3 text-ink focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <Performance />
        <Exterior />
        <Design />
        <Interior />
        <Gallery />
        <FinalSection />
      </main>
      <Footer />
    </MotionConfig>
  );
}
