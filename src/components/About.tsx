const highlights = ["Poster Design", "Social Media Content", "Event Publication"];

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-y border-neutral-200 py-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
              About
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal text-neutral-950 sm:text-4xl">
              Visual yang rapi untuk publikasi digital.
            </h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-neutral-600">
              Saya memiliki ketertarikan pada desain visual, khususnya poster
              acara, publikasi organisasi, dan konten media sosial. Portfolio
              ini berisi beberapa karya desain yang pernah saya buat untuk
              kebutuhan event, promosi, dan publikasi digital.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {highlights.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-neutral-200 bg-white p-5 text-sm font-semibold text-neutral-950 shadow-sm"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
