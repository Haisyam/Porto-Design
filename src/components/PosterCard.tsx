"use client";

import Image from "next/image";
import { Camera, Eye } from "lucide-react";
import { useState } from "react";
import type { Poster } from "@/types/poster";

type PosterCardProps = {
  poster: Poster;
  onPreview: (poster: Poster) => void;
};

export default function PosterCard({ poster, onPreview }: PosterCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article className="group overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <button
        type="button"
        onClick={() => onPreview(poster)}
        className="relative block aspect-[4/5] w-full overflow-hidden bg-neutral-100 text-left"
        aria-label={`Preview poster ${poster.title}`}
      >
        {imageError ? (
          <div className="flex h-full items-center justify-center px-6 text-center text-sm font-medium text-neutral-500">
            Gambar belum tersedia
          </div>
        ) : (
          <Image
            src={poster.image}
            alt={`Poster ${poster.title}`}
            fill
            sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setImageError(true)}
          />
        )}
      </button>

      <div className="space-y-4 p-5">
        <div>
          <div className="mb-2 flex items-center justify-between gap-3">
            <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-600">
              {poster.category}
            </span>
            <span className="text-xs font-medium text-neutral-500">
              {poster.year}
            </span>
          </div>
          <h3 className="text-lg font-semibold text-neutral-950">
            {poster.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-neutral-600">
            {poster.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {poster.tools.map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-neutral-200 px-3 py-1 text-xs text-neutral-600"
            >
              {tool}
            </span>
          ))}
        </div>

        <div
          className={`grid gap-2 ${
            poster.instagramUrl ? "grid-cols-2" : "grid-cols-1"
          }`}
        >
          <button
            type="button"
            onClick={() => onPreview(poster)}
            className="inline-flex h-10 w-full min-w-0 items-center justify-center gap-2 rounded-full bg-neutral-950 px-3 text-[13px] font-semibold text-white transition-colors duration-300 hover:bg-neutral-800 sm:px-4 sm:text-sm"
          >
            <Eye aria-hidden="true" className="h-4 w-4" />
            Preview
          </button>
          {poster.instagramUrl ? (
            <a
              href={poster.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 w-full min-w-0 items-center justify-center gap-2 rounded-full border border-neutral-200 px-3 text-[13px] font-semibold text-neutral-950 transition-colors duration-300 hover:bg-neutral-100 sm:px-4 sm:text-sm"
            >
              <Camera aria-hidden="true" className="h-4 w-4" />
              Instagram
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
