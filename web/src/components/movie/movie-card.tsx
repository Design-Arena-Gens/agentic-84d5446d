"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Movie } from "@/types/movies";

type MovieCardProps = {
  movie: Movie;
  index: number;
};

export function MovieCard({ movie, index }: MovieCardProps) {
  const positionDelay = useMemo(() => Math.min(index * 0.045, 0.45), [index]);
  const releaseYear = useMemo(
    () => (movie.releaseDate ? new Date(movie.releaseDate).getFullYear() : "—"),
    [movie.releaseDate],
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: positionDelay, duration: 0.6 }}
      className="group relative h-[320px] w-[220px] flex-none overflow-hidden rounded-2xl border border-white/5 bg-white/5 shadow-lg shadow-black/40"
    >
      <div className="absolute inset-0">
        {movie.posterUrl ? (
          <Image
            src={movie.posterUrl}
            alt={movie.title}
            fill
            sizes="220px"
            className="object-cover object-top transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-netflix.gray via-black to-black" />
        )}
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black via-black/60 to-transparent" />
      </div>

      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-center gap-2 p-3">
          <span className="rounded-full border border-white/10 bg-black/40 px-2 py-0.5 text-xs font-semibold text-white/70">
            {movie.rating.toFixed(1)}
          </span>
          {movie.score && (
            <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-300">
              {movie.score}% match
            </span>
          )}
        </div>
        <div className="space-y-3 p-3">
          <div className="space-y-1">
            <h3 className="text-base font-semibold text-white drop-shadow">{movie.title}</h3>
            <p className="text-xs uppercase tracking-wide text-white/50">{releaseYear}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-wide text-white/50">
            {movie.genres.slice(0, 2).map((genre) => (
              <span key={genre} className="rounded-full border border-white/10 px-2 py-0.5">
                {genre}
              </span>
            ))}
          </div>
          <Link
            href={`/#details-${movie.tmdbId}`}
            className="inline-flex w-full items-center justify-center rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white transition group-hover:bg-white/20"
          >
            Explore
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
