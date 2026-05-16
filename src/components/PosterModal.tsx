"use client";

import Image from "next/image";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import type { Poster } from "@/types/poster";

type PosterModalProps = {
  poster: Poster | null;
  onClose: () => void;
};

export default function PosterModal({ poster, onClose }: PosterModalProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (!poster) {
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [poster, onClose]);

  if (!poster) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/75 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="poster-modal-title"
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl items-center justify-center overflow-hidden rounded-3xl bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-neutral-700 shadow-md ring-1 ring-neutral-200 backdrop-blur transition-colors duration-300 hover:bg-white hover:text-neutral-950 sm:right-5 sm:top-5"
          aria-label="Tutup preview"
        >
          <X aria-hidden="true" className="h-5 w-5" />
        </button>

        <div className="relative h-[78vh] min-h-[360px] w-full bg-neutral-100 sm:h-[84vh]">
          {imageError ? (
            <div className="flex h-full min-h-[360px] items-center justify-center px-6 text-center text-sm font-medium text-neutral-500">
              Gambar belum tersedia
            </div>
          ) : (
            <Image
              src={poster.image}
              alt={`Poster ${poster.title}`}
              fill
              sizes="100vw"
              className="object-contain"
              priority
              onError={() => setImageError(true)}
            />
          )}
        </div>
      </div>
    </div>
  );
}
