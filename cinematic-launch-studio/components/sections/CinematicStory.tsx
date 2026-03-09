"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CountUp } from "@/components/ui/CountUp";
import type { HomepageContent } from "@/types/homepage";
import { cn } from "@/utils/cn";

const ProductCanvas = dynamic(() => import("@/components/three/ProductCanvas"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse bg-slate-900/60" />
});

gsap.registerPlugin(ScrollTrigger);

export function CinematicStory({ content }: { content: HomepageContent }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const storySteps = useMemo(
    () => [
      {
        id: "hero",
        label: "01 Hero",
        title: content.hero_title,
        copy: content.hero_subtitle,
        kicker: "Product launch"
      },
      {
        id: "exploded",
        label: "02 Engineering",
        title: "Exploded precision architecture",
        copy:
          "Thermal core, neural accelerator, and modular battery array animate apart to reveal precision engineering.",
        kicker: "Internal design"
      },
      {
        id: "features",
        label: "03 Features",
        title: "Feature layers unfold with depth",
        copy: "Layered optics, low-latency sensors, and adaptive cooling reveal one capability at a time as you scroll.",
        kicker: "Parallax reveal"
      },
      {
        id: "viewer",
        label: "04 Viewer",
        title: "Touch the product in 3D",
        copy: "Drag to rotate and inspect the product body in a live high-fidelity viewport.",
        kicker: "Interactive orbit"
      },
      {
        id: "specs",
        label: "05 Specs",
        title: "Specification intelligence panel",
        copy: "Performance metrics animate in sequence to communicate power, efficiency, and throughput.",
        kicker: "Animated data"
      },
      {
        id: "pricing",
        label: "06 Pricing",
        title: content.pricing_headline,
        copy: "Choose your performance tier and launch globally with premium support.",
        kicker: "Purchase"
      }
    ],
    [content]
  );

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          setProgress(self.progress);
          const index = Math.min(storySteps.length - 1, Math.floor(self.progress * storySteps.length));
          setActiveStep(index);
        }
      });

      gsap.utils.toArray<HTMLElement>("[data-story-card]").forEach((card) => {
        gsap.fromTo(
          card,
          { y: 90, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 76%",
              end: "top 45%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, [storySteps.length]);

  const specStepActive = useMemo(() => activeStep >= 4, [activeStep]);

  return (
    <div ref={containerRef} className="relative">
      <div className="sticky top-0 h-screen">
        <ProductCanvas progress={progress} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg" />
      </div>

      <div className="pointer-events-none fixed left-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-2 lg:flex">
        {storySteps.map((step, index) => (
          <div
            key={step.id}
            className={cn(
              "h-1 rounded-full transition-all duration-300",
              activeStep === index ? "w-10 bg-neon" : "w-4 bg-white/30"
            )}
          />
        ))}
      </div>

      <section className="section-frame flex items-center">
        <div data-story-card className="glass-panel max-w-xl rounded-3xl p-8 lg:p-10">
          <p className="text-xs uppercase tracking-[0.22em] text-neon">{storySteps[0].kicker}</p>
          <h1 className="story-title mt-4 text-4xl leading-tight lg:text-6xl">{storySteps[0].title}</h1>
          <p className="story-copy mt-5 text-lg">{storySteps[0].copy}</p>
          <motion.a
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
            href={content.hero_cta_link}
            className="pointer-events-auto mt-7 rounded-full border border-neon/50 bg-neon/10 px-6 py-3 text-sm font-medium text-ink"
          >
            {content.hero_cta_label}
          </motion.a>
        </div>
      </section>

      <section className="section-frame flex items-center justify-end">
        <div data-story-card className="glass-panel max-w-lg rounded-3xl p-8 lg:p-10">
          <p className="text-xs uppercase tracking-[0.22em] text-neon">{storySteps[1].kicker}</p>
          <h2 className="story-title mt-4 text-3xl lg:text-5xl">{storySteps[1].title}</h2>
          <p className="story-copy mt-4">{storySteps[1].copy}</p>
        </div>
      </section>

      <section id="features" className="section-frame flex items-center">
        <div data-story-card className="glass-panel max-w-2xl rounded-3xl p-8 lg:p-10">
          <p className="text-xs uppercase tracking-[0.22em] text-neon">{storySteps[2].kicker}</p>
          <h2 className="story-title mt-4 text-3xl lg:text-5xl">{storySteps[2].title}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              ["AI Co-Processor", "72 TOPS inference"],
              ["Thermal Grid", "42% more sustained output"],
              ["Quantum Audio", "Spatial beam alignment"]
            ].map(([title, copy]) => (
              <div key={title} className="rounded-2xl border border-white/15 bg-white/5 p-4">
                <p className="text-sm font-medium text-ink">{title}</p>
                <p className="mt-2 text-sm text-steel">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-frame flex items-center justify-end">
        <div data-story-card className="glass-panel max-w-md rounded-3xl p-8 lg:p-10">
          <p className="text-xs uppercase tracking-[0.22em] text-neon">{storySteps[3].kicker}</p>
          <h2 className="story-title mt-4 text-3xl lg:text-5xl">{storySteps[3].title}</h2>
          <p className="story-copy mt-4">{storySteps[3].copy}</p>
          <p className="mt-5 text-xs uppercase tracking-[0.18em] text-white/65">Tip: drag directly on the model between this section and specs.</p>
        </div>
      </section>

      <section id="specs" className="section-frame flex items-center">
        <div data-story-card className="glass-panel max-w-3xl rounded-3xl p-8 lg:p-10">
          <p className="text-xs uppercase tracking-[0.22em] text-neon">{storySteps[4].kicker}</p>
          <h2 className="story-title mt-4 text-3xl lg:text-5xl">{storySteps[4].title}</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {[
              { label: "Neural compute", value: 72, suffix: " TOPS" },
              { label: "Memory bandwidth", value: 960, suffix: " GB/s" },
              { label: "Efficiency gain", value: 42, suffix: "%" }
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/15 bg-slate-900/45 p-5">
                <p className="text-xs uppercase tracking-[0.14em] text-steel">{stat.label}</p>
                <p className="story-title mt-3 text-3xl">
                  <CountUp active={specStepActive} value={stat.value} suffix={stat.suffix} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="section-frame flex items-center justify-center pb-32">
        <div data-story-card className="glass-panel w-full max-w-5xl rounded-3xl p-8 lg:p-12">
          <p className="text-xs uppercase tracking-[0.22em] text-neon">{storySteps[5].kicker}</p>
          <h2 className="story-title mt-4 text-3xl lg:text-5xl">{storySteps[5].title}</h2>
          <p className="story-copy mt-4 max-w-xl">{storySteps[5].copy}</p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              ["Starter", "$1,999", "Single edge node"],
              ["Studio", "$4,999", "Cluster-ready deployment"],
              ["Enterprise", "Contact", "Custom hardware and SLA"]
            ].map(([plan, price, desc]) => (
              <motion.div
                whileHover={{ y: -8 }}
                key={plan}
                className="rounded-2xl border border-white/20 bg-white/5 p-5"
              >
                <p className="text-sm uppercase tracking-[0.12em] text-steel">{plan}</p>
                <p className="story-title mt-3 text-3xl">{price}</p>
                <p className="mt-2 text-sm text-steel">{desc}</p>
                <button className="mt-5 rounded-full border border-white/25 px-4 py-2 text-sm transition hover:border-neon">
                  Select
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
