import { ArrowRight, Camera } from "lucide-react";
import { siteConfig } from "@/data/site";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      <div className="absolute top-24 left-1/2 -z-10 h-56 w-56 -translate-x-1/2 rounded-full bg-neutral-200/70 blur-3xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-600 shadow-sm">
            Haisyam Design Portfolio
          </p>
          <h1 className="text-5xl font-semibold tracking-normal text-neutral-950 sm:text-6xl lg:text-7xl">
            Design Portfolio
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600 sm:text-xl">
            Kumpulan poster, publikasi acara, dan konten visual yang pernah
            saya buat.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#works"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-neutral-950 px-6 text-sm font-semibold text-white transition-all duration-300 hover:bg-neutral-800"
            >
              Lihat Karya
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-neutral-200 bg-white px-6 text-sm font-semibold text-neutral-950 shadow-sm transition-all duration-300 hover:border-neutral-300 hover:bg-neutral-100"
            >
              <Camera aria-hidden="true" className="h-4 w-4" />
              Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
