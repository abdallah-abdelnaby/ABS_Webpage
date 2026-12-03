"use client";

import { ArrowUpRight } from "lucide-react";

import type { SiteConfig, WorkItem } from "@/config/site";

import { StaggerItem, StaggerWrap } from "./motion-reveal";
import { SectionHeading } from "./section-heading";

type WorkSectionProps = {
  work: SiteConfig["work"];
};

function WorkCard({ item }: { item: WorkItem }) {
  return (
    <article className="flex h-full flex-col rounded-[30px] border border-steel-200 bg-white p-6 shadow-panel md:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <p className="eyebrow max-w-[70%] text-steel-500">{item.context}</p>
        <span className="inline-flex items-center rounded-full border border-accent-500/20 bg-accent-500/5 px-3 py-1.5 text-[0.72rem] font-medium text-accent-600">
          {item.status}
        </span>
      </div>

      <h4 className="mt-4 text-xl font-semibold tracking-[-0.03em] text-steel-900 md:text-2xl">{item.name}</h4>
      <p className="mt-3 text-base leading-7 text-steel-500">{item.description}</p>

      {item.href ? (
        <div className="mt-auto pt-6">
          <a
            href={item.href}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-600 underline decoration-accent-500/30 underline-offset-4 transition hover:text-accent-500"
          >
            {item.ctaLabel}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      ) : null}
    </article>
  );
}

export function WorkSection({ work }: WorkSectionProps) {
  return (
    <section
      id="work"
      className="scroll-mt-28 border-b border-steel-200 bg-steel-100 py-20 md:scroll-mt-32 md:py-24"
      aria-labelledby="work-heading"
    >
      <div className="shell">
        <SectionHeading id="work-heading" eyebrow={work.eyebrow} title={work.title} description={work.description} />

        <div className="space-y-12">
          {work.groups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-5 text-lg font-semibold tracking-[-0.02em] text-steel-900">{group.title}</h3>
              <StaggerWrap
                className={`grid gap-5 md:grid-cols-2 ${group.items.length === 3 ? "xl:grid-cols-3" : ""}`}
                staggerChildren={0.08}
              >
                {group.items.map((item) => (
                  <StaggerItem key={item.name}>
                    <WorkCard item={item} />
                  </StaggerItem>
                ))}
              </StaggerWrap>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
