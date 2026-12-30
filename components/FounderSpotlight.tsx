"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { CITY_PAGE_COPY } from "@/lib/city-page-copy";
import { CONTENT_MAX, PAGE_GUTTER_X } from "@/lib/interior-images";
import { withBrandHighlight } from "./BrandInline";
import { useStudioLocation } from "./LocationProvider";

type FounderSpotlightProps = {
  variant?: "full" | "compact";
};

export function FounderSpotlight({ variant = "full" }: FounderSpotlightProps) {
  const { location } = useStudioLocation();
  const isCompact = variant === "compact";
  const s = CITY_PAGE_COPY[location.id].leadershipSpotlight;

  return (
    <section
      className={`border-t border-ink/10 bg-panel/35 ${isCompact ? "py-12 sm:py-14" : "py-16 sm:py-20"} ${PAGE_GUTTER_X}`}
      aria-label={s.sectionAriaLabel}
    >
      <div className={`mx-auto ${CONTENT_MAX}`}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className={`relative overflow-hidden rounded-[1.6rem] border border-ink/12 bg-gradient-to-br from-canvas/95 via-canvas/88 to-panel/50 shadow-[0_24px_56px_-34px_rgba(27,63,46,0.45)] ${
            isCompact ? "grid gap-6 p-5 sm:p-7 lg:grid-cols-[210px_1fr]" : "grid gap-8 p-6 sm:p-8 lg:grid-cols-[260px_1fr]"
          }`}
        >
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-accent/10 blur-[75px]"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -left-20 bottom-0 h-56 w-56 rounded-full bg-ink/10 blur-[80px]"
            aria-hidden
          />

          <div className="flex items-center justify-center lg:items-start lg:justify-start">
            <div
              className={`relative overflow-hidden rounded-[1.25rem] border border-ink/12 bg-canvas shadow-[0_18px_34px_-24px_rgba(0,0,0,0.45)] ${
                isCompact ? "h-[250px] w-[200px]" : "h-[280px] w-[220px]"
              }`}
            >
              <Image
                src={s.imageSrc}
                alt={s.imageAlt}
                fill
                sizes={isCompact ? "200px" : "220px"}
                className="object-cover object-[center_18%]"
                priority
              />
            </div>
          </div>

          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent-strong">
              {s.eyebrow} · {location.label}
            </p>
            <h2 className={`mt-3 font-display tracking-tight text-ink ${isCompact ? "text-4xl sm:text-[2.7rem]" : "text-4xl sm:text-5xl"}`}>
              {s.name}
            </h2>
            <p className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
              {s.designation ? (
                <span className="inline-flex rounded-full border border-accent/40 bg-accent/14 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent-strong shadow-[0_1px_0_rgba(255,255,255,0.35)_inset]">
                  {s.designation}
                </span>
              ) : null}
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-ink/70">
                {s.designation ? (
                  <>
                    <span className="text-ink/35" aria-hidden>
                      ·{" "}
                    </span>
                    {withBrandHighlight(s.roleLine)}
                  </>
                ) : (
                  withBrandHighlight(s.roleLine)
                )}
              </span>
            </p>
            <p className={`${isCompact ? "mt-4 text-base" : "mt-5 text-lg"} max-w-3xl leading-relaxed text-muted`}>
              {withBrandHighlight(s.bio)}
            </p>

            <ul className={`grid gap-3 ${isCompact ? "mt-5 sm:grid-cols-2" : "mt-6 sm:grid-cols-2"}`}>
              {s.highlights.map((h) => (
                <li
                  key={`${s.name}-${h.title}`}
                  className="rounded-xl border border-ink/10 bg-canvas/75 px-4 py-3 text-sm text-ink/85"
                >
                  <span className="font-semibold text-ink">{h.title}</span> {h.body}
                </li>
              ))}
            </ul>

            {s.awardImageSrc && !isCompact ? (
              <figure className="mt-5 overflow-hidden rounded-2xl border border-ink/12 bg-ink/5 shadow-[0_18px_40px_-28px_rgba(27,63,46,0.5)]">
                <div className={`relative w-full ${isCompact ? "aspect-[16/9]" : "aspect-[16/8]"}`}>
                  <Image
                    src={s.awardImageSrc}
                    alt={s.awardImageAlt ?? s.awardCaption ?? "Award ceremony"}
                    fill
                    sizes="(max-width: 1024px) 100vw, 720px"
                    className="object-cover object-[center_42%]"
                  />
                </div>
                {s.awardCaption ? (
                  <figcaption className="px-4 py-3 text-xs font-medium leading-relaxed text-muted sm:text-sm">
                    {s.awardCaption}
                  </figcaption>
                ) : null}
              </figure>
            ) : null}

            {isCompact ? (
              <Link
                href={`/${location.id}/about`}
                className="mt-5 inline-flex items-center gap-2 rounded-full border border-ink/18 bg-canvas/60 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-ink transition hover:border-accent/45 hover:text-accent-strong"
              >
                {s.compactCtaLabel}
                <span aria-hidden>→</span>
              </Link>
            ) : null}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
