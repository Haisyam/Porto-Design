Buatkan sebuah website portfolio desain menggunakan Next.js yang simpel, elegan, modern, dan responsive. Website ini digunakan untuk menampilkan kumpulan poster desain yang sudah pernah dibuat. Poster bisa berasal dari file gambar lokal seperti PNG/JPG/WebP dan beberapa poster memiliki link postingan Instagram.

Tujuan utama website:
- Menjadi portfolio desain pribadi.
- Fokus utama website adalah menampilkan poster sebagai galeri karya.
- Tampilan harus clean, elegan, minimalis, dan visual-first.
- Jangan membuat desain terlalu ramai.
- Poster harus menjadi elemen utama yang paling menonjol.
- Website harus terasa profesional, cepat, ringan, dan mudah dikembangkan.

Tech stack yang digunakan:
- Next.js versi terbaru
- App Router
- TypeScript
- TailwindCSS
- React Hooks
- Tidak menggunakan backend
- Tidak menggunakan database
- Data poster cukup menggunakan file data lokal
- Boleh menggunakan lucide-react untuk icon
- Gunakan struktur folder yang rapi dan profesional, tetapi jangan terlalu dipecah berlebihan.

Perintah instalasi awal:
Gunakan Next.js dengan TypeScript dan TailwindCSS.

Contoh:
npx create-next-app@latest design-portfolio

Saat setup pilih:
- TypeScript: Yes
- ESLint: Yes
- Tailwind CSS: Yes
- src directory: Yes
- App Router: Yes
- Turbopack: boleh Yes
- Import alias: Yes

Jika menggunakan icon:
npm install lucide-react

Konsep desain:
- Simple, elegant, clean, dan modern.
- Background menggunakan warna netral seperti putih, off-white, abu muda, atau dark elegant.
- Gunakan font modern seperti Inter, Poppins, atau Google Sans Flex.
- Gunakan card dengan rounded corner, border tipis, shadow halus, dan hover effect yang smooth.
- Gunakan spacing yang lega agar portfolio terlihat premium.
- Gunakan animasi ringan, tidak berlebihan.
- Layout harus nyaman dilihat di desktop, tablet, dan mobile.
- Hindari warna yang terlalu ramai.
- Gunakan maksimal 1 warna aksen, misalnya hitam, biru gelap, atau ungu soft.

Tema visual yang disarankan:
- Gunakan tema light elegant.
- Background utama: #f8f8f8 atau putih.
- Text utama: neutral/dark.
- Card: putih dengan border abu-abu tipis.
- Accent: hitam atau biru gelap.
- Gunakan rounded-2xl atau rounded-3xl.
- Gunakan shadow halus.

Struktur halaman yang harus dibuat:

1. Navbar
- Navbar sederhana dan sticky/fixed di bagian atas.
- Isi navbar:
  - Logo/nama portfolio, contoh: “Haisyam Portfolio”
  - Menu: Home, Works, About, Contact
- Navbar harus responsive.
- Pada mobile, boleh dibuat menu sederhana atau tetap horizontal jika masih rapi.
- Tambahkan efek blur/transparan agar terlihat modern.
- Menu navbar harus menggunakan smooth scroll ke section terkait.

2. Hero Section
- Bagian pembuka website.
- Tampilkan nama dan deskripsi singkat.
- Contoh teks utama:
  “Design Portfolio”
- Contoh subtitle:
  “Kumpulan poster, publikasi acara, dan konten visual yang pernah saya buat.”
- Tambahkan CTA button:
  - “Lihat Karya”
  - “Instagram”
- Hero harus terlihat sederhana, elegan, dan tidak terlalu penuh.
- Tambahkan elemen dekoratif minimal seperti gradient blur atau garis tipis, tetapi jangan mengganggu poster.

3. Works / Gallery Section
- Ini adalah bagian utama website.
- Tampilkan semua poster dalam bentuk grid gallery.
- Di desktop tampil 3 atau 4 kolom.
- Di tablet tampil 2 kolom.
- Di mobile tampil 1 kolom.
- Setiap poster ditampilkan dalam card.
- Card poster berisi:
  - Gambar poster
  - Judul poster
  - Kategori
  - Tahun
  - Tools yang digunakan
  - Tombol “Preview”
  - Tombol “Lihat Instagram” jika poster memiliki link Instagram
- Jika poster tidak memiliki link Instagram, tombol Instagram jangan ditampilkan.
- Poster harus menggunakan object-cover atau object-contain yang rapi agar tidak pecah.
- Tambahkan efek hover:
  - gambar sedikit zoom
  - card naik sedikit
  - shadow lebih jelas
- Pastikan gambar tetap proporsional.

4. Filter Kategori
- Tambahkan fitur filter kategori di atas gallery.
- Contoh kategori:
  - All
  - Event
  - Kampus
  - BEM
  - UMKM
  - Social Media
  - Instagram
- Saat kategori diklik, gallery hanya menampilkan poster sesuai kategori.
- Kategori aktif harus memiliki style berbeda.
- Filter harus tetap rapi di mobile, bisa horizontal scroll jika terlalu panjang.
- Buat kategori secara dinamis dari data poster.
- Tambahkan kategori “All” secara default.

5. Modal Preview
- Saat user klik poster atau tombol “Preview”, tampilkan modal preview.
- Modal menampilkan:
  - Gambar poster ukuran besar
  - Judul poster
  - Deskripsi singkat
  - Kategori
  - Tahun
  - Tools
  - Tombol “Lihat di Instagram” jika ada link
  - Tombol close
- Modal harus responsive.
- Modal background menggunakan overlay gelap transparan.
- Modal bisa ditutup dengan tombol X.
- Modal bisa ditutup dengan klik area luar modal.
- Modal bisa ditutup dengan tombol Escape jika memungkinkan.
- Jangan membuat modal terlalu berat.
- Saat modal terbuka, body sebaiknya tidak bisa scroll.

6. About Section
- Buat section “About”.
- Isinya deskripsi singkat tentang portfolio dan minat desain.
- Contoh teks:
  “Saya memiliki ketertarikan pada desain visual, khususnya poster acara, publikasi organisasi, dan konten media sosial. Portfolio ini berisi beberapa karya desain yang pernah saya buat untuk kebutuhan event, promosi, dan publikasi digital.”
- Section ini harus singkat dan elegan.
- Tambahkan 3 highlight kecil:
  - Poster Design
  - Social Media Content
  - Event Publication

7. Contact Section
- Buat section kontak sederhana.
- Tampilkan informasi kontak:
  - Instagram
  - WhatsApp
  - Email
- Gunakan button/link yang rapi.
- Tambahkan teks ajakan:
  “Tertarik bekerja sama atau ingin melihat karya lainnya? Hubungi saya melalui kontak berikut.”
- Pastikan semua link mudah diedit dari data/config.

8. Footer
- Footer sederhana.
- Tampilkan copyright:
  “© 2026 Haisyam Design Portfolio. All rights reserved.”
- Tambahkan link kecil ke Instagram jika ada.

Data poster:
- Buat data poster dalam satu file khusus, misalnya:
  src/data/posters.ts
- Data harus berbentuk array object.
- Gunakan TypeScript type/interface agar lebih rapi.
- Gunakan contoh data dummy yang mudah saya ubah.
- Format data wajib seperti ini:

export type Poster = {
  id: number;
  title: string;
  category: string;
  image: string;
  instagramUrl?: string | null;
  year: string;
  tools: string[];
  description: string;
};

const posters: Poster[] = [
  {
    id: 1,
    title: "Open Stand UMKM",
    category: "Event",
    image: "/posters/open-stand-umkm.png",
    instagramUrl: "https://instagram.com/...",
    year: "2026",
    tools: ["Canva", "Photoshop"],
    description: "Poster promosi kegiatan UMKM untuk kebutuhan publikasi media sosial."
  },
  {
    id: 2,
    title: "BEM Festival",
    category: "Kampus",
    image: "/posters/bem-festival.png",
    instagramUrl: null,
    year: "2026",
    tools: ["Canva"],
    description: "Poster publikasi kegiatan kampus untuk promosi acara BEM Festival."
  }
];

export default posters;

Catatan penting untuk gambar:
- Simpan semua gambar poster lokal di folder:
  public/posters/
- Gunakan path gambar seperti:
  /posters/nama-file.png
- Untuk poster dari Instagram, tetap gunakan file gambar lokal sebagai tampilan utama.
- Link Instagram hanya digunakan sebagai tombol “Lihat di Instagram”.
- Jangan embed Instagram langsung di halaman utama karena loading bisa berat dan tampilan kurang konsisten.
- Website harus tetap bisa berjalan meskipun instagramUrl bernilai null.

Struktur folder yang diinginkan:

src/
  app/
    globals.css
    layout.tsx
    page.tsx
  components/
    Navbar.tsx
    Hero.tsx
    Gallery.tsx
    PosterCard.tsx
    PosterModal.tsx
    About.tsx
    Contact.tsx
    Footer.tsx
  data/
    posters.ts
  types/
    poster.ts

public/
  posters/
    open-stand-umkm.png
    bem-festival.png

Catatan struktur:
- Jika type Poster sudah dibuat di src/types/poster.ts, maka src/data/posters.ts harus import type tersebut.
- Jangan membuat struktur terlalu kompleks.
- Komponen utama cukup berada di folder src/components.
- Halaman utama cukup di src/app/page.tsx.
- Styling global di src/app/globals.css.

Fitur utama yang wajib ada:
- Gallery poster responsive.
- Filter kategori.
- Modal preview poster.
- Tombol link Instagram opsional.
- Data poster mudah diedit.
- Tampilan simple dan elegan.
- Navbar smooth scroll ke section.
- Hover effect halus.
- Responsive mobile-first.
- Tidak menggunakan backend.
- Tidak menggunakan database.
- Tidak perlu login/admin.
- Semua data poster cukup dari file posters.ts.
- Optimasi gambar menggunakan komponen Image dari next/image jika memungkinkan.
- Gunakan alt text pada setiap gambar.
- Website harus SEO friendly secara dasar.

SEO dan metadata:
- Atur metadata di src/app/layout.tsx.
- Metadata minimal:
  title: "Haisyam Design Portfolio"
  description: "Portfolio desain berisi kumpulan poster, publikasi acara, dan konten visual."
- Gunakan language html "id".
- Gunakan struktur heading yang benar:
  h1 untuk hero
  h2 untuk section utama
- Pastikan website tetap accessible.

Detail UI/UX:
- Gunakan ukuran gambar poster yang konsisten di card.
- Poster jangan sampai gepeng.
- Tambahkan fallback sederhana jika gambar gagal dimuat.
- Button harus memiliki state hover.
- Tambahkan transition duration yang halus.
- Pastikan kontras warna nyaman dibaca.
- Jangan terlalu banyak teks karena fokus utama adalah visual poster.
- Website harus terlihat seperti portfolio profesional, bukan halaman galeri biasa.
- Gunakan empty state jika filter tidak memiliki poster.
- External link seperti Instagram, WhatsApp, dan Email harus aman dengan target="_blank" dan rel="noopener noreferrer" jika perlu.

Arahan implementasi:
- Buat seluruh component yang dibutuhkan.
- Gunakan React hooks seperlunya, misalnya useState untuk filter dan modal.
- Karena menggunakan App Router, komponen yang memakai useState harus diberi directive:
  "use client";
- Gunakan data dari posters.ts untuk render gallery.
- Buat kategori secara dinamis dari data poster.
- Tambahkan kategori “All” secara default.
- Saat filter aktif, tampilkan hanya poster dengan kategori yang sesuai.
- Saat modal terbuka, body boleh dibuat tidak scroll jika memungkinkan.
- Pastikan tidak ada error ketika poster belum punya instagramUrl.
- Pastikan project bisa langsung dijalankan dengan:
  npm install
  npm run dev

Style TailwindCSS:
- Gunakan utility class TailwindCSS secara rapi.
- Gunakan container dengan max-width agar konten tidak terlalu lebar.
- Gunakan class seperti:
  max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
- Gunakan rounded-2xl atau rounded-3xl.
- Gunakan shadow-sm/shadow-md.
- Gunakan border border-gray-200.
- Gunakan transition-all duration-300.
- Gunakan grid responsive:
  grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6
- Untuk tema light elegant gunakan warna:
  bg-neutral-50
  text-neutral-950
  bg-white
  border-neutral-200
  text-neutral-600
- Untuk aksen gunakan:
  bg-neutral-950
  text-white
  hover:bg-neutral-800

Konten default yang bisa digunakan:

Nama portfolio:
Haisyam Design Portfolio

Hero title:
Design Portfolio

Hero subtitle:
Kumpulan poster, publikasi acara, dan konten visual yang pernah saya buat.

About:
Saya memiliki ketertarikan pada desain visual, khususnya poster acara, publikasi organisasi, dan konten media sosial. Portfolio ini berisi beberapa karya desain yang pernah saya buat untuk kebutuhan event, promosi, dan publikasi digital.

Contact CTA:
Tertarik bekerja sama atau ingin melihat karya lainnya? Hubungi saya melalui kontak berikut.

Kontak dummy:
Instagram: https://instagram.com/username
WhatsApp: https://wa.me/6281234567890
Email: mailto:email@example.com

Tambahkan komentar singkat pada bagian data posters.ts agar saya mudah mengganti data poster.

Output yang saya inginkan:
- Berikan kode lengkap project Next.js + TypeScript + TailwindCSS.
- Buat semua file yang diperlukan.
- Jangan hanya menjelaskan konsep.
- Implementasikan langsung semua fitur.
- Pastikan kode bersih, rapi, dan mudah dikembangkan.
- Pastikan tidak ada dependency yang tidak perlu.
- Jika menggunakan icon, boleh pakai lucide-react.
- Jika lucide-react digunakan, sertakan instruksi install:
  npm install lucide-react
- Jangan gunakan backend.
- Jangan gunakan database.
- Jangan gunakan embed Instagram sebagai tampilan utama.
- Gunakan link Instagram sebagai tombol eksternal saja.
- Buat hasil akhir seperti portfolio desain profesional yang simpel, elegan, responsive, dan cocok untuk menampilkan poster.