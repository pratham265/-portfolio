/**
 * ScrollSmoother replacement using Lenis for buttery smooth scrolling
 * Maintains the same API that Navbar.tsx and initialFX.ts expect
 */
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";

gsap.registerPlugin(ScrollTrigger);

interface ScrollSmootherConfig {
  wrapper?: string;
  content?: string;
  smooth?: number;
  speed?: number;
  effects?: boolean;
  autoResize?: boolean;
  ignoreMobileResize?: boolean;
}

let lenisInstance: Lenis | null = null;

export class ScrollSmoother {
  private _paused: boolean = false;

  constructor(config: ScrollSmootherConfig = {}) {
    // Create Lenis smooth scroller
    lenisInstance = new Lenis({
      duration: config.smooth ? config.smooth : 1.4,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2,
    });

    // Connect Lenis to GSAP ScrollTrigger
    lenisInstance.on("scroll", ScrollTrigger.update);

    // Add Lenis to GSAP ticker for perfect sync
    gsap.ticker.add((time) => {
      lenisInstance?.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  static create(config: ScrollSmootherConfig = {}): ScrollSmoother {
    return new ScrollSmoother(config);
  }

  static refresh(_hard?: boolean) {
    ScrollTrigger.refresh();
  }

  scrollTop(value?: number) {
    if (value !== undefined) {
      lenisInstance?.scrollTo(value, { immediate: true });
    }
    return lenisInstance?.scroll || window.scrollY || 0;
  }

  scrollTo(
    target: string | number | null,
    smooth?: boolean,
    _position?: string
  ) {
    if (!target) return;
    lenisInstance?.scrollTo(target, {
      immediate: !smooth,
      duration: smooth ? 1.2 : 0,
    });
  }

  paused(value?: boolean) {
    if (value !== undefined) {
      this._paused = value;
      if (value) {
        lenisInstance?.stop();
        document.body.style.overflowY = "hidden";
      } else {
        lenisInstance?.start();
        document.body.style.overflowY = "auto";
      }
    }
    return this._paused;
  }
}
