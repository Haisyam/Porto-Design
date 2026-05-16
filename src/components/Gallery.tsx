"use client";

import { useMemo, useState } from "react";
import posters from "@/data/posters";
import type { Poster } from "@/types/poster";
import PosterCard from "@/components/PosterCard";
import PosterModal from "@/components/PosterModal";

const allCategory = "All";

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState(allCategory);
  const [selectedPoster, setSelectedPoster] = useState<Poster | null>(null);

  const categories = useMemo(() => {
    return [
      allCategory,
      ...Array.from(new Set(posters.map((poster) => poster.category))),
    ];
  }, []);

  const filteredPosters = useMemo(() => {
    if (activeCategory === allCategory) {
      return posters;
    }

    return posters.filter((poster) => poster.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="works" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
              Works
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal text-neutral-950 sm:text-4xl">
              Poster Gallery
            </h2>
            <p className="mt-4 text-neutral-600">
              Kumpulan poster pilihan untuk event, publikasi kampus, UMKM, dan
              konten digital.
            </p>
          </div>
          <p className="text-sm font-medium text-neutral-500">
            {filteredPosters.length} karya ditampilkan
          </p>
        </div>

        <div className="mt-10 overflow-x-auto pb-2">
          <div className="flex min-w-max gap-2">
            {categories.map((category) => {
              const isActive = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "border-neutral-950 bg-neutral-950 text-white"
                      : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-300 hover:bg-neutral-100 hover:text-neutral-950"
                  }`}
                  aria-pressed={isActive}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {filteredPosters.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredPosters.map((poster) => (
              <PosterCard
                key={poster.id}
                poster={poster}
                onPreview={setSelectedPoster}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border border-dashed border-neutral-300 bg-white p-10 text-center text-neutral-600">
            Belum ada poster untuk kategori ini.
          </div>
        )}
      </div>

      <PosterModal
        key={selectedPoster?.id ?? "empty"}
        poster={selectedPoster}
        onClose={() => setSelectedPoster(null)}
      />
    </section>
  );
}
