"use client";

import { useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export interface PanelData {
  id: string;
  title: string;
  description: string;
  imageSrc?: string;
}

interface PinnedScrollytellingProps {
  panels: PanelData[];
}

export default function PinnedScrollytelling({ panels }: PinnedScrollytellingProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        if (!sectionRef.current || !scrollRef.current) return;

        // Calculate the total width to translate
        // scrollWidth is the total width of all panels, innerWidth is what we see
        const scrollWidth = scrollRef.current.scrollWidth - window.innerWidth;

        gsap.to(scrollRef.current, {
          x: -scrollWidth,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            // Pin for the amount of pixels equal to the horizontal scroll distance
            end: `+=${scrollWidth}`,
            pin: true,
            scrub: 1, // Smooth scrubbing
            invalidateOnRefresh: true, // Recalculates on resize
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="relative bg-bg overflow-hidden">
      {/* 
        On mobile: standard vertical flex.
        On desktop: flex row with width determined by content
      */}
      <div 
        ref={scrollRef} 
        className="flex flex-col md:flex-row md:w-max h-auto md:h-screen items-center"
      >
        {panels.map((panel, i) => (
          <div
            key={panel.id}
            className="w-full md:w-screen flex-shrink-0 flex items-center justify-center p-6 md:p-12 py-20 md:py-0"
          >
            <div className="flex max-w-[1160px] mx-auto w-full flex-col md:flex-row items-center gap-10 md:gap-20">
              {/* Text Content */}
              <div className="flex-1 space-y-6">
                <div className="inline-block px-3 py-1 bg-ink/5 text-ink/70 rounded-full text-sm font-medium tracking-wide mb-2">
                  0{i + 1}
                </div>
                <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight text-ink">
                  {panel.title}
                </h2>
                <p className="text-lg text-muted md:text-xl leading-relaxed max-w-lg">
                  {panel.description}
                </p>
              </div>
              
              {/* Visual/Image Content */}
              <div className="flex-1 w-full flex justify-center">
                {panel.imageSrc ? (
                  <div className="relative w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border border-border/50 group">
                    <img 
                      src={panel.imageSrc} 
                      alt={panel.title}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>
                ) : (
                  <div className="w-full max-w-md aspect-[4/5] rounded-3xl bg-gradient-to-br from-ink/5 to-transparent shadow-2xl border border-border/40 flex flex-col items-center justify-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-ink/10 flex items-center justify-center">
                      <div className="w-8 h-8 rounded-full bg-ink/20 animate-ping" />
                    </div>
                    <span className="text-muted/60 font-mono tracking-widest text-sm uppercase">Interactive Zone</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
