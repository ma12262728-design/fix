"use client";

import * as React from "react";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "../../lib/utils";

// Register ScrollTrigger safely for React
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// -------------------------------------------------------------------------
// 1. THEME-ADAPTIVE INLINE STYLES
// -------------------------------------------------------------------------
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&display=swap');

.cinematic-hero-wrapper {
  font-family: 'Plus Jakarta Sans', sans-serif;
  -webkit-font-smoothing: antialiased;
  
  --pill-bg-1: color-mix(in oklch, var(--foreground) 3%, transparent);
  --pill-bg-2: color-mix(in oklch, var(--foreground) 1%, transparent);
  --pill-shadow: color-mix(in oklch, var(--background) 50%, transparent);
  --pill-highlight: color-mix(in oklch, var(--foreground) 10%, transparent);
  --pill-inset-shadow: color-mix(in oklch, var(--background) 80%, transparent);
  --pill-border: color-mix(in oklch, var(--foreground) 8%, transparent);
  
  --pill-bg-1-hover: color-mix(in oklch, var(--foreground) 8%, transparent);
  --pill-bg-2-hover: color-mix(in oklch, var(--foreground) 2%, transparent);
  --pill-border-hover: color-mix(in oklch, var(--foreground) 20%, transparent);
  --pill-shadow-hover: color-mix(in oklch, var(--background) 70%, transparent);
  --pill-highlight-hover: color-mix(in oklch, var(--foreground) 20%, transparent);
}

@keyframes hero-breathe {
  0% { transform: translate(-50%, -50%) scale(1); opacity: 0.6; }
  100% { transform: translate(-50%, -50%) scale(1.1); opacity: 1; }
}

@keyframes hero-scroll-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

@keyframes hero-heartbeat {
  0%, 100% { transform: scale(1); filter: drop-shadow(0 0 5px color-mix(in oklch, var(--destructive) 50%, transparent)); }
  15%, 45% { transform: scale(1.2); filter: drop-shadow(0 0 10px color-mix(in oklch, var(--destructive) 80%, transparent)); }
  30% { transform: scale(1); }
}

.animate-hero-breathe {
  animation: hero-breathe 8s ease-in-out infinite alternate;
}

.animate-hero-scroll-marquee {
  animation: hero-scroll-marquee 40s linear infinite;
}

.animate-hero-heartbeat {
  animation: hero-heartbeat 2s cubic-bezier(0.25, 1, 0.5, 1) infinite;
}

/* Theme-adaptive Grid Background */
.hero-bg-grid {
  background-size: 60px 60px;
  background-image: 
    linear-gradient(to right, color-mix(in oklch, var(--foreground) 3%, transparent) 1px, transparent 1px),
    linear-gradient(to bottom, color-mix(in oklch, var(--foreground) 3%, transparent) 1px, transparent 1px);
  mask-image: linear-gradient(to bottom, transparent, black 10%, black 90%, transparent);
  -webkit-mask-image: linear-gradient(to bottom, transparent, black 10%, black 90%, transparent);
}

/* Theme-adaptive Aurora Glow */
.hero-aurora {
  background: radial-gradient(
    circle at 50% 50%, 
    color-mix(in oklch, var(--primary) 15%, transparent) 0%, 
    color-mix(in oklch, var(--secondary) 15%, transparent) 40%, 
    transparent 70%
  );
}

/* Glass Pill Theming */
.hero-glass-pill {
  background: linear-gradient(145deg, var(--pill-bg-1) 0%, var(--pill-bg-2) 100%);
  box-shadow: 
      0 10px 30px -10px var(--pill-shadow), 
      inset 0 1px 1px var(--pill-highlight), 
      inset 0 -1px 2px var(--pill-inset-shadow);
  border: 1px solid var(--pill-border);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.hero-glass-pill:hover {
  background: linear-gradient(145deg, var(--pill-bg-1-hover) 0%, var(--pill-bg-2-hover) 100%);
  border-color: var(--pill-border-hover);
  box-shadow: 
      0 20px 40px -10px var(--pill-shadow-hover), 
      inset 0 1px 1px var(--pill-highlight-hover);
  color: var(--foreground);
}

/* Giant Background Text Masking */
.hero-giant-bg-text {
  font-size: 26vw;
  line-height: 0.75;
  font-weight: 900;
  letter-spacing: -0.05em;
  color: transparent;
  -webkit-text-stroke: 1px color-mix(in oklch, var(--foreground) 5%, transparent);
  background: linear-gradient(180deg, transparent 0%, color-mix(in oklch, var(--foreground) 10%, transparent) 60%);
  -webkit-background-clip: text;
  background-clip: text;
}

/* Metallic Text Glow */
.hero-text-glow {
  background: linear-gradient(180deg, var(--foreground) 0%, color-mix(in oklch, var(--foreground) 40%, transparent) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  filter: drop-shadow(0px 0px 20px color-mix(in oklch, var(--foreground) 15%, transparent));
}
`;

// -------------------------------------------------------------------------
// 2. MAGNETIC BUTTON PRIMITIVE
// -------------------------------------------------------------------------
export type MagneticButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & 
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    as?: React.ElementType;
  };

const MagneticButton = React.forwardRef<HTMLElement, MagneticButtonProps>(
  ({ className, children, as: Component = "button", ...props }, forwardedRef) => {
    const localRef = useRef<HTMLElement>(null);

    useEffect(() => {
      if (typeof window === "undefined") return;
      const element = localRef.current;
      if (!element) return;

      const ctx = gsap.context(() => {
        const handleMouseMove = (e: MouseEvent) => {
          const rect = element.getBoundingClientRect();
          const h = rect.width / 2;
          const w = rect.height / 2;
          const x = e.clientX - rect.left - h;
          const y = e.clientY - rect.top - w;

          gsap.to(element, {
            x: x * 0.4,
            y: y * 0.4,
            rotationX: -y * 0.15,
            rotationY: x * 0.15,
            scale: 1.05,
            ease: "power2.out",
            duration: 0.4,
          });
        };

        const handleMouseLeave = () => {
          gsap.to(element, {
            x: 0,
            y: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            ease: "elastic.out(1, 0.3)",
            duration: 1.2,
          });
        };

        element.addEventListener("mousemove", handleMouseMove as any);
        element.addEventListener("mouseleave", handleMouseLeave);

        return () => {
          element.removeEventListener("mousemove", handleMouseMove as any);
          element.removeEventListener("mouseleave", handleMouseLeave);
        };
      }, element);

      return () => ctx.revert();
    },[]);

    return (
      <Component
        ref={(node: HTMLElement) => {
          (localRef as any).current = node;
          if (typeof forwardedRef === "function") forwardedRef(node);
          else if (forwardedRef) (forwardedRef as any).current = node;
        }}
        className={cn("cursor-pointer", className)}
        {...props}
      >
        {children}
      </Component>
    );
  }
);
MagneticButton.displayName = "MagneticButton";

// -------------------------------------------------------------------------
// 3. MAIN COMPONENT
// -------------------------------------------------------------------------
const MarqueeItem = () => (
  <div className="flex items-center space-x-12 px-6">
    <span>Digital Innovation</span> <span className="text-primary/60">✦</span>
    <span>Modern Branding</span> <span className="text-secondary/60">✦</span>
    <span>Scalable Platforms</span> <span className="text-primary/60">✦</span>
    <span>Cloud Infrastructure</span> <span className="text-secondary/60">✦</span>
    <span>Absolute Precision</span> <span className="text-primary/60">✦</span>
  </div>
);

export function CinematicHero() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const giantTextRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!wrapperRef.current) return;

    const ctx = gsap.context(() => {
      // Background Parallax going down
      gsap.to(giantTextRef.current, {
        y: "20vh",
        opacity: 0.1,
        ease: "none",
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Front content fades out / scrolls up faster
      gsap.to([headingRef.current, linksRef.current], {
        y: "-10vh",
        opacity: 0,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, wrapperRef);

    return () => ctx.revert();
  },[]);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
      
      {/* 
        The top standard screen hero
      */}
      <div
        ref={wrapperRef}
        className="relative min-h-[100vh] w-full flex flex-col justify-center items-center overflow-hidden bg-bg-light text-primary cinematic-hero-wrapper z-20 shadow-[0_20px_50px_rgba(0,0,0,0.05)]"
      >
        
        {/* Ambient Light & Grid Background */}
        <div className="hero-aurora absolute left-1/2 top-1/2 h-[80vh] w-[90vw] -translate-x-1/2 -translate-y-1/2 animate-hero-breathe rounded-[50%] blur-[80px] pointer-events-none z-0 opacity-20" />
        <div className="hero-bg-grid absolute inset-0 z-0 pointer-events-none opacity-[0.03]" />

        {/* Giant background text - At top instead of bottom for Hero */}
        <div
          ref={giantTextRef}
          className="hero-giant-bg-text absolute top-[10vh] left-1/2 -translate-x-1/2 whitespace-nowrap z-0 pointer-events-none select-none text-primary/5"
        >
          AMMAR
        </div>

        {/* 1. Diagonal Sleek Marquee (Bottom of Hero) */}
        <div className="absolute bottom-12 left-0 w-full overflow-hidden border-y border-black/5 bg-white/60 backdrop-blur-md py-4 z-10 rotate-2 scale-110 shadow-xl">
          <div className="flex w-max animate-hero-scroll-marquee text-xs md:text-sm font-bold tracking-[0.3em] text-primary/40 uppercase">
            <MarqueeItem />
            <MarqueeItem />
          </div>
        </div>

        {/* 2. Main Center Content */}
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 mt-16 w-full max-w-5xl mx-auto">
          <h2
            ref={headingRef}
            className="text-5xl md:text-[100px] font-black tracking-tighter mb-12 text-center text-primary leading-[0.85] uppercase font-display italic"
          >
            Digital <br /> <span className="not-italic text-accent underline decoration-accent/20 underline-offset-[16px] decoration-[6px]">Excellence</span>
          </h2>

          <p className="text-xl md:text-2xl text-gray-text mb-12 max-w-2xl leading-relaxed font-bold tracking-tight text-center relative z-10 uppercase opacity-70">
             Architecting high-performance custom web ecosystems for the next generation.
          </p>

          {/* Interactive Magnetic Pills Layout */}
          <div ref={linksRef} className="flex flex-col items-center gap-6 w-full">
            {/* Primary Interactions */}
            <div className="flex flex-wrap justify-center gap-4 w-full">
              <MagneticButton as="a" href="/order" className="btn-bold-primary px-10 py-5 rounded-[40px] font-bold text-sm md:text-base flex items-center gap-3 group shadow-2xl shadow-accent/40">
                Order Now
              </MagneticButton>
              
              <MagneticButton as="a" href="/contact" className="liquid-glass px-10 py-5 rounded-[40px] text-primary font-bold text-sm md:text-base flex items-center gap-3 group hover:bg-black/5 transition-all">
                Contact Us
              </MagneticButton>

              <MagneticButton as="a" href="/auth" className="liquid-glass px-10 py-5 rounded-[40px] text-primary font-bold text-sm md:text-base flex items-center gap-3 group hover:bg-accent/10 transition-all border border-accent/30">
                Sign Up
              </MagneticButton>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}
