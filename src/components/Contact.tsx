import { Camera, Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site";

const contacts = [
  {
    label: "Instagram",
    href: siteConfig.instagramUrl,
    icon: Camera,
  },
  {
    label: "WhatsApp",
    href: siteConfig.whatsappUrl,
    icon: MessageCircle,
  },
  {
    label: "Email",
    href: siteConfig.emailUrl,
    icon: Mail,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
          Contact
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-normal text-neutral-950 sm:text-4xl">
          Mari terhubung.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-neutral-600">
          Tertarik bekerja sama atau ingin melihat karya lainnya? Hubungi saya
          melalui kontak berikut.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          {contacts.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto:") ? undefined : "_blank"}
              rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-neutral-200 bg-white px-6 text-sm font-semibold text-neutral-950 shadow-sm transition-all duration-300 hover:border-neutral-300 hover:bg-neutral-100"
            >
              <Icon aria-hidden="true" className="h-4 w-4" />
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
