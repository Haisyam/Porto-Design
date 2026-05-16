import { siteConfig } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-8 text-sm text-neutral-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>Copyright 2026 {siteConfig.name}. All rights reserved.</p>
        <a
          href={siteConfig.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-neutral-700 transition-colors duration-300 hover:text-neutral-950"
        >
          Instagram
        </a>
      </div>
    </footer>
  );
}
