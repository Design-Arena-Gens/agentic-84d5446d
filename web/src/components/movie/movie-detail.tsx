"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Movie } from "@/types/movies";
import { QualitySelector } from "./quality-selector";

type MovieDetailProps = {
  movie: Movie;
};

export function MovieDetail({ movie }: MovieDetailProps) {
  return (
    <section
      id={`details-${movie.tmdbId}`}
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 via-black/60 to-black p-6 shadow-2xl shadow-black/40 md:p-10"
    >
      <div className="relative grid gap-10 md:grid-cols-[280px,1fr]">
        <div className="relative aspect-[2/3] overflow-hidden rounded-2xl border border-white/10">
          {movie.posterUrl && (
            <Image
              src={movie.posterUrl}
              alt={movie.title}
              fill
              className="object-cover"
              sizes="280px"
            />
          )}
        </div>
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-3xl font-bold text-white">{movie.title}</h3>
              <p className="text-sm text-white/60">
                {movie.releaseDate} • {movie.runtime ? `${movie.runtime} mins` : "Feature film"}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/20 px-4 py-2 text-sm font-semibold text-emerald-300">
                {movie.rating.toFixed(1)} IMDb
              </span>
              <span className="rounded-full border border-white/20 px-4 py-2 text-xs uppercase tracking-wide text-white/70">
                {movie.genres.slice(0, 3).join(" · ")}
              </span>
            </div>
          </div>
          <p className="max-w-3xl text-base leading-relaxed text-white/70">{movie.overview}</p>
          {movie.cast && movie.cast.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-white/70 uppercase tracking-wide">
                Featured Cast
              </h4>
              <div className="flex flex-wrap gap-3 text-sm text-white/70">
                {movie.cast.map((person) => (
                  <div
                    key={person.id}
                    className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1"
                  >
                    {person.profileUrl ? (
                      <Image
                        src={person.profileUrl}
                        alt={person.name}
                        width={32}
                        height={32}
                        className="h-8 w-8 rounded-full object-cover"
                      />
                    ) : (
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-xs text-white/50">
                        {person.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")
                          .slice(0, 2)}
                      </span>
                    )}
                    <div className="leading-tight">
                      <p className="text-white">{person.name}</p>
                      <p className="text-xs text-white/50">{person.character}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <QualitySelector qualities={movie.quality} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
