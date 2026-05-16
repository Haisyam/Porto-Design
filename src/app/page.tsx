import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import posters from "@/data/posters";
import { siteConfig } from "@/data/site";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: siteConfig.name,
        url: siteConfig.siteUrl,
        description: siteConfig.description,
        inLanguage: "id-ID",
      },
      {
        "@type": "Person",
        name: siteConfig.creatorName,
        url: siteConfig.siteUrl,
        email: siteConfig.emailAddress,
        sameAs: [siteConfig.instagramUrl, siteConfig.whatsappUrl],
        jobTitle: "Graphic Designer",
      },
      {
        "@type": "CollectionPage",
        name: siteConfig.name,
        url: siteConfig.siteUrl,
        description: siteConfig.description,
        inLanguage: "id-ID",
        author: {
          "@type": "Person",
          name: siteConfig.creatorName,
        },
        hasPart: posters.map((poster) => ({
          "@type": "CreativeWork",
          name: poster.title,
          description: poster.description,
          genre: poster.category,
          dateCreated: `${poster.year}-01-01`,
          image: `${siteConfig.siteUrl}${poster.image}`,
          keywords: poster.tools.join(", "),
          url: poster.instagramUrl || siteConfig.siteUrl,
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <Gallery />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
