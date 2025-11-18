"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Movie } from "@/types/movies";

type HeroBannerProps = {
  feature: Movie;
};

export function HeroBanner({ feature }: HeroBannerProps) {
  const releaseYear = useMemo(
    () => (feature.releaseDate ? new Date(feature.releaseDate).getFullYear() : "—"),
    [feature.releaseDate],
  );

  return (
    <section className="relative isolate h-[80vh] min-h-[560px] overflow-hidden rounded-3xl border border-white/10 bg-black/40">
      <motion.div
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2 }}
        className="absolute inset-0"
      >
        {feature.backdropUrl ? (
          <Image
            src={feature.backdropUrl}
            alt={feature.title}
            fill
            priority
            className="object-cover object-center brightness-90"
            sizes="100vw"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-b from-netflix.gray/60 to-black" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/20" />
      </motion.div>

      <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-center gap-8 px-10 py-16">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="space-y-6 max-w-2xl"
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-black/40 px-4 py-1 text-sm text-white/80 backdrop-blur">
            <span className="font-semibold text-white">Box office spotlight</span>
            <div className="flex items-center gap-2 text-white/60">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>Now playing</span>
            </div>
          </div>
          <h1 className="text-5xl font-black tracking-tight text-white sm:text-6xl">
            {feature.title}
          </h1>
          {feature.tagLine && (
            <p className="text-lg text-white/80 sm:text-xl">{feature.tagLine}</p>
          )}
          <p className="text-base text-white/70">{feature.overview}</p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-white/80">
            <span className="rounded-lg border border-white/20 bg-white/10 px-3 py-1">
              {releaseYear}
            </span>
            <span>{feature.runtime ? `${feature.runtime} min` : "Feature film"}</span>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-white">{feature.rating?.toFixed(1)}</span>
              <span className="text-white/60">Audience</span>
            </div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-white/60">
              {feature.genres.slice(0, 3).map((genre) => (
                <span key={genre} className="rounded border border-white/10 px-3 py-1">
                  {genre}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="flex flex-wrap items-center gap-4"
        >
          <a
            href={feature.quality[0]?.streamUrl ?? "#"}
            className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black shadow-glow transition hover:bg-white/90"
          >
            <span>Play</span>
            <span className="text-xs font-medium uppercase tracking-wide text-black/70">
              {feature.quality[0]?.resolution ?? "HD"}
            </span>
          </a>
          {feature.trailerUrl && (
            <a
              href={feature.trailerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/65 hover:bg-white/10"
            >
              Watch trailer
            </a>
          )}
          <Link
            href={`/#details-${feature.tmdbId}`}
            className="inline-flex items-center gap-3 rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/40 hover:text-white"
          >
            View details
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
