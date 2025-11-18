"use client";

import { useRef } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { motion, useScroll, useTransform } from "framer-motion";
import type { Movie } from "@/types/movies";
import { MovieCard } from "./movie-card";

type MovieRowProps = {
  id: string;
  title: string;
  description?: string;
  movies: Movie[];
  accent?: "red" | "blue" | "purple" | "green";
};

const ACCENT_GRADIENT: Record<NonNullable<MovieRowProps["accent"]>, string> = {
  red: "from-[#ff2d55]/40 to-transparent",
  blue: "from-[#0ea5e9]/40 to-transparent",
  purple: "from-[#8b5cf6]/40 to-transparent",
  green: "from-[#22c55e]/40 to-transparent",
};

export function MovieRow({ id, title, description, movies, accent = "red" }: MovieRowProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollXProgress } = useScroll({ container: containerRef });
  const opacity = useTransform(scrollXProgress, [0, 1], [0, 1]);

  const scroll = (direction: "left" | "right") => {
    const container = containerRef.current;
    if (!container) return;
    const scrollAmount = direction === "left" ? -container.clientWidth : container.clientWidth;
    container.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  return (
    <section id={id} className="relative space-y-6">
      <div className="flex flex-col gap-2">
        <div className="inline-flex items-center gap-3">
          <h2 className="text-2xl font-bold tracking-tight text-white">{title}</h2>
          <motion.span
            style={{ opacity }}
            className={`h-2 w-24 rounded-full bg-gradient-to-r ${ACCENT_GRADIENT[accent]}`}
          />
        </div>
        {description && <p className="max-w-3xl text-sm text-white/60">{description}</p>}
      </div>
      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black via-black/70 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black via-black/70 to-transparent" />
        <div
          ref={containerRef}
          className="scrollbar-none -mx-4 flex snap-x gap-6 overflow-x-auto px-4 pb-4 pt-2"
        >
          {movies.map((movie, index) => (
            <div key={movie.tmdbId} className="snap-start">
              <MovieCard movie={movie} index={index} />
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center">
          <button
            type="button"
            onClick={() => scroll("left")}
            className="pointer-events-auto -ml-4 hidden rounded-full border border-white/10 bg-black/70 p-3 text-white transition hover:border-white/40 hover:bg-black sm:flex"
            aria-label="Scroll left"
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center">
          <button
            type="button"
            onClick={() => scroll("right")}
            className="pointer-events-auto -mr-4 hidden rounded-full border border-white/10 bg-black/70 p-3 text-white transition hover:border-white/40 hover:bg-black sm:flex"
            aria-label="Scroll right"
          >
            <ChevronRightIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
