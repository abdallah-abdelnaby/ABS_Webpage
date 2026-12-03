"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import type { SiteConfig } from "@/config/site";

type HeroSectionProps = {
  hero: SiteConfig["hero"];
};

function buttonClass(variant: SiteConfig["hero"]["ctas"][number]["variant"]) {
  return variant === "primary" ? "button-primary" : "button-secondary";
}

export function HeroSection({ hero }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-midnight-950 pb-16 pt-16 md:pb-20 md:pt-24" aria-labelledby="hero-heading">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,rgba(77,134,255,0.2),transparent_24%),radial-gradient(circle_at_84%_12%,rgba(77,134,255,0.14),transparent_22%),linear-gradient(180deg,#09111f_0%,#09111f_58%,#0f1828_100%)]" />
        <div className="absolute inset-0 grid-dark opacity-30" />
      </div>

      <div className="shell relative">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-8"
        >
          <div className="space-y-5">
            <p className="eyebrow text-white/55">{hero.eyebrow}</p>
            <h1
              id="hero-heading"
              className="max-w-4xl text-balance text-[clamp(2.65rem,5.1vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-white"
            >
              {hero.headline}
            </h1>
            <p className="max-w-2xl text-base leading-7 text-white/70 md:text-lg md:leading-8">{hero.subheadline}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            {hero.ctas.map((cta) => (
              <Link key={cta.href} href={cta.href} className={buttonClass(cta.variant)}>
                {cta.label}
              </Link>
            ))}
          </div>

          <div className="grid gap-4 pt-4 md:grid-cols-3">
            {hero.metrics.map((metric) => (
              <div key={metric.value} className="dark-panel p-5">
                <p className="text-2xl font-semibold tracking-[-0.05em] text-white">{metric.value}</p>
                <p className="mt-2 text-sm leading-6 text-white/80">{metric.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
