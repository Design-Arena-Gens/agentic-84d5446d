"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { MovieQuality } from "@/types/movies";

type QualitySelectorProps = {
  qualities: MovieQuality[];
  title?: string;
};

export function QualitySelector({ qualities, title = "Streaming qualities" }: QualitySelectorProps) {
  const [activeQuality, setActiveQuality] = useState(qualities[0]);

  return (
    <div className="space-y-6 rounded-2xl border border-white/10 bg-black/60 p-6 shadow-xl shadow-black/40">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <p className="text-sm text-white/60">
            Adaptive playback with per-quality bitrate analysis and download options.
          </p>
        </div>
        {activeQuality?.downloadUrl && (
          <a
            href={activeQuality.downloadUrl}
            className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:border-white/60 hover:bg-white/10"
          >
            Download
          </a>
        )}
      </div>
      <div className="flex flex-wrap gap-3">
        {qualities.map((quality) => {
          const isActive = quality.label === activeQuality?.label;
          return (
            <button
              key={quality.label}
              type="button"
              onClick={() => setActiveQuality(quality)}
              className={`group relative overflow-hidden rounded-xl border px-5 py-3 text-left transition ${
                isActive
                  ? "border-netflix-red/70 bg-netflix-red/20 shadow-glow"
                  : "border-white/10 bg-white/5 hover:border-white/40 hover:bg-white/10"
              }`}
            >
              <div className="text-sm font-semibold text-white">{quality.label}</div>
              <div className="text-xs text-white/60">
                {quality.resolution} · {quality.audio} · {quality.bitrate}
              </div>
            </button>
          );
        })}
      </div>
      <AnimatePresence mode="wait">
        {activeQuality && (
          <motion.div
            key={activeQuality.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-black/50 p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-white/70">
              <div>
                <span className="text-white/90">Streaming endpoint</span>
                <code className="ml-2 rounded bg-black/60 px-2 py-1 text-xs text-emerald-400">
                  {activeQuality.streamUrl}
                </code>
              </div>
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-wide text-white/60">
                Adaptive Bitrate
              </span>
            </div>
            <div className="grid gap-3 text-xs text-white/60 sm:grid-cols-3">
              <div className="rounded-lg border border-white/5 bg-white/5 p-3">
                <p className="text-white/40">Resolution</p>
                <p className="text-white text-base font-semibold">{activeQuality.resolution}</p>
              </div>
              <div className="rounded-lg border border-white/5 bg-white/5 p-3">
                <p className="text-white/40">Bitrate Target</p>
                <p className="text-white text-base font-semibold">{activeQuality.bitrate}</p>
              </div>
              <div className="rounded-lg border border-white/5 bg-white/5 p-3">
                <p className="text-white/40">Audio</p>
                <p className="text-white text-base font-semibold">{activeQuality.audio}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
