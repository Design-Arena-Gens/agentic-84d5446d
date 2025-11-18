"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import type { Movie } from "@/types/movies";

type Props = {
  movies: Movie[];
};

export function BoxOfficeTicker({ movies }: Props) {
  const duplicatedMovies = useMemo(() => [...movies, ...movies], [movies]);

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-black/60">
      <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
        <div>
          <h3 className="text-lg font-semibold text-white">Live box office pulse</h3>
          <p className="text-sm text-white/50">
            Updated hourly · Global theatrical gross and streaming premium access
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span>Real-time</span>
        </div>
      </div>
      <div className="relative">
        <motion.div
          className="flex animate-marquee gap-12 whitespace-nowrap px-6 py-5 text-sm text-white/70"
          aria-live="polite"
        >
          {duplicatedMovies.map((movie, index) => (
            <div key={`${movie.tmdbId}-${index}`} className="flex items-center gap-4">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-wide text-white/60">
                #{(index % movies.length) + 1}
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="font-semibold text-white">{movie.title}</span>
                <span className="text-white/50">
                  {movie.genres[0] ?? "Feature"} · {movie.rating.toFixed(1)} ·{" "}
                  {new Date(movie.releaseDate).toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
