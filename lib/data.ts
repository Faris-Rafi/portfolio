export type Skill = {
  name: string;
  type: string;
};

export type Project = {
  id: number;
  key: string;
  title: string;
  short_description: string;
  description: string;
  role: string;
  role_description: string;
  site_url: string;
  repo_url: string;
  ios_url?: string;
  android_url?: string;
  tech_stacks: string[];
  isAvailable: boolean;
  type: string;
  project_type: 'web' | 'mobile';
  images: string[];
};

export const mySkills: Skill[] = [
  { name: "TypeScript", type: "Front-End" },
  { name: "JavaScript", type: "Front-End" },
  { name: "React", type: "Front-End" },
  { name: "React Native", type: "Front-End" },
  { name: "Next.js", type: "Front-End" },
  { name: "Flutter", type: "Front-End" },
  { name: "Redux", type: "Front-End" },
  { name: "Tailwind CSS", type: "Front-End" },
  { name: "Framer Motion", type: "Front-End" },
  { name: "Laravel", type: "Back-End" },
  { name: "PHP", type: "Back-End" },
  { name: "Node.js", type: "Back-End" },
  { name: "Express.js", type: "Back-End" },
  { name: "MySQL", type: "Databases" },
  { name: "Firebase", type: "Databases" },
  { name: "MongoDB", type: "Databases" },
  { name: "Nginx", type: "DevOps & Tooling" },
  { name: "Cloudflare", type: "DevOps & Tooling" },
  { name: "Git", type: "DevOps & Tooling" },
  { name: "GitHub", type: "DevOps & Tooling" },
  { name: "Docker", type: "DevOps & Tooling" },
  { name: "Vercel", type: "DevOps & Tooling" },
  { name: "VS Code", type: "DevOps & Tooling" },
];

export const myProjects: Project[] = [
  {
    id: Date.now() + Math.floor(Math.random() * 100000),
    key: "sklik",
    title: "Sklik - Platform Pemendek URL Bermerek & Analitik",
    short_description:
      "Platform SaaS berperforma tinggi yang menawarkan tautan pendek bermerek, routing domain khusus, analitik klik real-time, dan kontrol akses berbasis peran.",
    description:
      "sklik.id adalah platform SaaS produksi untuk pemendek URL dan manajemen tautan yang dibangun untuk kampanye, pelacakan konten, dan analitik mendalam. Platform ini memungkinkan pengguna mengubah URL panjang menjadi tautan pendek bermerek, menambahkan domain khusus, dan memantau performa lalu lintas secara real-time.",
    role: "Full-Stack Developer",
    role_description:
      "Saya memimpin arsitektur dan implementasi full-stack dari platform ini. Di sisi backend, saya merancang routing RESTful yang cepat untuk redirect tautan, pemetaan domain khusus, dan penyimpanan data menggunakan Laravel dan MySQL. Di sisi frontend, saya membangun dashboard analitik real-time dan antarmuka manajemen yang responsif dengan React dan TypeScript. Selain itu, saya juga mengonfigurasi infrastruktur deployment produksi menggunakan reverse proxy Nginx dan Cloudflare untuk caching CDN dan SSL.",
    site_url: "https://sklik.id",
    repo_url: "",
    tech_stacks: ["TypeScript", "React", "Laravel", "PHP", "MySQL", "Nginx", "Cloudflare", "Docker"],
    isAvailable: true,
    type: "company",
    project_type: "web",
    images: ['/projects/sklik/image-1.png', '/projects/sklik/image-2.png', '/projects/sklik/image-3.png', '/projects/sklik/image-4.png', '/projects/sklik/image-5.png', '/projects/sklik/image-6.png', '/projects/sklik/image-7.png', '/projects/sklik/image-8.png', '/projects/sklik/image-9.png'],
  },
  {
    id: Date.now() + Math.floor(Math.random() * 100000),
    key: "idcpns_mobile",
    title: "IDCPNS - Aplikasi Mobile",
    short_description:
      "Aplikasi mobile untuk layanan belajar, tryout, dan bimbingan untuk mempersiapkan ujian CPNS dan tes akademi pegawai negeri.",
    description:
      "IDCPNS adalah aplikasi yang menyediakan layanan belajar, tryout, dan bimbingan untuk membantu Anda mempersiapkan ujian CPNS dan tes akademi pegawai negeri. IDCPNS juga menyediakan informasi, materi, soal, tryout online, dan bimbingan gratis untuk membantu Anda mempersiapkan proses seleksi CPNS dan tes akademi pegawai negeri.",
    role: "Lead Full-Stack & Mobile Developer",
    role_description:
      "Sebagai lead full-stack developer pada proyek ini, saya bertanggung jawab atas pemantauan tugas harian, penetapan target sprint, dan pembagian modul fitur sesuai kemampuan masing-masing anggota tim agar momentum rilis tetap terjaga. Saya memastikan sinkronisasi yang mulus antara backend Laravel/React dan aplikasi mobile Flutter untuk autentikasi pengguna, pemrosesan pembayaran (Xendit/Midtrans), dan modul penilaian. Saya juga mengambil alih penuh pengembangan kodebase aplikasi mobile Flutter setelah ada realokasi tim.",
    site_url: "https://idcpns.com/",
    repo_url: "",
    ios_url: "https://apps.apple.com/pl/app/idcpns-tryout-bimbel-cpns/id6755351524",
    android_url: "https://play.google.com/store/apps/details?id=com.idcpns.idcpns_app",
    tech_stacks: ["Flutter", "Laravel", "PHP"],
    isAvailable: true,
    type: "company",
    project_type: "mobile",
    images: ['/projects/idcpns-mobile/image-1.jpeg', '/projects/idcpns-mobile/image-2.jpeg', '/projects/idcpns-mobile/image-3.jpeg', '/projects/idcpns-mobile/image-4.jpeg', '/projects/idcpns-mobile/image-5.jpeg', '/projects/idcpns-mobile/image-6.jpeg', '/projects/idcpns-mobile/image-7.jpeg'],
  },
  {
    id: Date.now() + Math.floor(Math.random() * 100000),
    key: "samuji",
    title: "SAMUJI - Sistem Manajemen Penilaian & Ujian Sekolah",
    short_description:
      "Platform ujian berbasis web dan mobile yang dirancang khusus untuk kebutuhan sekolah di Indonesia.",
    description:
      "SAMUJI adalah platform ujian berbasis web dan mobile yang dirancang khusus untuk kebutuhan sekolah di Indonesia. Dengan SAMUJI, guru dapat membuat soal ujian, mengatur jadwal, memantau siswa, dan memperoleh nilai secara otomatis.",
    role: "Front-End Developer",
    role_description:
      "Saya bertanggung jawab atas seluruh arsitektur dan pengembangan front-end platform SAMUJI. Saya mengembangkan seluruh antarmuka pengguna dan logika aplikasi untuk lima peran pengguna yang berbeda menggunakan React dan TypeScript. Saya bekerja sama erat dengan developer backend untuk menentukan kebutuhan API dan mengintegrasikannya dengan API Laravel.",
    site_url: "https://ujian.eksam.cloud",
    repo_url: "",
    tech_stacks: ["TypeScript", "React", "Laravel", "PHP", "MySQL"],
    isAvailable: true,
    type: "company",
    project_type: "web",
    images: ['/projects/samuji/image-1.png', '/projects/samuji/image-2.png', '/projects/samuji/image-3.png', '/projects/samuji/image-4.png', '/projects/samuji/image-5.png', '/projects/samuji/image-6.jpg'],
  },
  {
    id: Date.now() + Math.floor(Math.random() * 100000),
    key: "belajarpppk",
    title: "BelajarPPPK - Platform E-Learning",
    short_description:
      "Website untuk layanan belajar, tryout, dan bimbingan untuk mempersiapkan ujian PPPK Indonesia.",
    description:
      "BELAJARPPPK adalah website yang menawarkan layanan belajar, tryout, dan bimbingan untuk membantu Anda mempersiapkan ujian PPPK Indonesia. BELAJARPPPK juga menyediakan informasi, materi, soal, tryout online, dan bimbingan gratis untuk membantu Anda mempersiapkan proses seleksi pegawai pemerintah dengan perjanjian kerja (PPPK).",
    role: "Full-Stack Developer",
    role_description:
      "Sebagai full-stack developer pada proyek ini, saya bertanggung jawab atas seluruh siklus pengembangan. Ini mencakup merancang dan membangun front-end React, mengembangkan API backend dan struktur database, serta yang paling penting, mengintegrasikan gateway pembayaran pihak ketiga untuk menangani semua transaksi.",
    site_url: "https://belajarpppk.com/",
    repo_url: "",
    tech_stacks: ["JavaScript", "React", "Laravel", "PHP", "MySQL"],
    isAvailable: true,
    type: "company",
    project_type: "web",
    images: ['/projects/belajarpppk/image-1.png', '/projects/belajarpppk/image-2.png', '/projects/belajarpppk/image-3.png', '/projects/belajarpppk/image-4.png', '/projects/belajarpppk/image-5.png'],
  },
  {
    id: Date.now() + Math.floor(Math.random() * 100000),
    key: "idcpns",
    title: "IDCPNS - Platform E-Learning",
    short_description:
      "Website untuk layanan belajar, tryout, dan bimbingan untuk mempersiapkan ujian CPNS dan tes akademi pegawai negeri.",
    description:
      "IDCPNS adalah website yang menawarkan layanan belajar, tryout, dan bimbingan untuk membantu Anda mempersiapkan ujian CPNS dan tes akademi pegawai negeri. IDCPNS juga menyediakan informasi, materi, soal, tryout online, dan bimbingan gratis untuk membantu Anda mempersiapkan proses seleksi CPNS dan tes akademi pegawai negeri.",
    role: "Full-Stack Developer",
    role_description:
      "Sebagai full-stack developer pada proyek ini, saya bertanggung jawab atas seluruh siklus pengembangan. Ini mencakup merancang dan membangun front-end React, mengembangkan API backend dan struktur database, serta yang paling penting, mengintegrasikan gateway pembayaran pihak ketiga untuk menangani semua transaksi.",
    site_url: "https://idcpns.com/",
    repo_url: "",
    tech_stacks: ["JavaScript", "React", "Laravel", "PHP", "MySQL"],
    isAvailable: true,
    type: "company",
    project_type: "web",
    images: ['/projects/idcpns/image-1.png', '/projects/idcpns/image-2.png', '/projects/idcpns/image-3.png', '/projects/idcpns/image-4.png', '/projects/idcpns/image-5.png'],
  },
  {
    id: Date.now() + Math.floor(Math.random() * 100000),
    key: "cms_belajarpppk",
    title: "BelajarPPPK - Admin & Sistem Manajemen Konten",
    short_description:
      "Sistem manajemen konten yang dibangun untuk Website BelajarPPPK.",
    description:
      "Sistem manajemen konten yang dibangun untuk Website BelajarPPPK. BELAJARPPPK adalah website yang menawarkan layanan belajar, tryout, dan bimbingan untuk membantu Anda mempersiapkan ujian PPPK Indonesia.",
    role: "Full-Stack Developer",
    role_description:
      "Sebagai full-stack developer pada proyek ini, saya bertanggung jawab atas seluruh siklus pengembangan. Pekerjaan saya meliputi merancang skema database untuk mengelola semua konten platform, membangun API backend dengan PHP dan Laravel untuk menangani semua operasi CRUD (Create, Read, Update, Delete), serta mengembangkan antarmuka pengguna yang responsif dan intuitif dengan React untuk administrator.",
    site_url: "",
    repo_url: "",
    tech_stacks: ["JavaScript", "React", "Laravel", "PHP", "MySQL"],
    isAvailable: true,
    type: "company",
    project_type: "web",
    images: ['/projects/cms-belajarpppk/image-1.png', '/projects/cms-belajarpppk/image-2.png', '/projects/cms-belajarpppk/image-3.png', '/projects/cms-belajarpppk/image-4.png'],
  },
  {
    id: Date.now() + Math.floor(Math.random() * 100000),
    key: "cms_idcpns",
    title: "IDCPNS - Admin & Sistem Manajemen Konten",
    short_description:
      "Sistem manajemen konten yang dibangun untuk Website IDCPNS.",
    description:
      "Sistem manajemen konten yang dibangun untuk Website IDCPNS. IDCPNS adalah website yang menawarkan layanan belajar, tryout, dan bimbingan untuk membantu Anda mempersiapkan ujian CPNS dan tes akademi pegawai negeri.",
    role: "Full-Stack Developer",
    role_description:
      "Sebagai full-stack developer pada proyek ini, saya bertanggung jawab atas seluruh siklus pengembangan. Pekerjaan saya meliputi merancang skema database untuk mengelola semua konten platform, membangun API backend dengan PHP dan Laravel untuk menangani semua operasi CRUD (Create, Read, Update, Delete), serta mengembangkan antarmuka pengguna yang responsif dan intuitif dengan React untuk administrator.",
    site_url: "",
    repo_url: "",
    tech_stacks: ["JavaScript", "React", "Laravel", "PHP", "MySQL"],
    isAvailable: false,
    type: "company",
    project_type: "web",
    images: ['/projects/cms-idcpns/image-1.png', '/projects/cms-idcpns/image-2.png', '/projects/cms-idcpns/image-3.png', '/projects/cms-idcpns/image-4.png'],
  },
  {
    id: Date.now() + Math.floor(Math.random() * 100000),
    key: "cms_eksam",
    title: "EKSAM - Admin & Sistem Manajemen Konten",
    short_description:
      "Sistem manajemen konten yang dibangun untuk Website EKSAM.",
    description:
      "Sistem manajemen konten yang dibangun untuk Website EKSAM. EKSAM adalah platform layanan pembelajaran yang bertujuan menjadi pendamping belajar terbaik di bidang pilihan Anda, dengan misi menyediakan materi pembelajaran berkualitas tinggi yang relevan dan akurat.",
    role: "Full-Stack Developer",
    role_description:
      "Sebagai full-stack developer pada proyek ini, saya bertanggung jawab atas seluruh siklus pengembangan. Pekerjaan saya meliputi merancang skema database untuk mengelola semua konten platform, membangun API backend dengan PHP dan Laravel untuk menangani semua operasi CRUD (Create, Read, Update, Delete), serta mengembangkan antarmuka pengguna yang responsif dan intuitif dengan React untuk administrator.",
    site_url: "",
    repo_url: "",
    tech_stacks: ["JavaScript", "React", "Laravel", "PHP", "MySQL"],
    isAvailable: false,
    type: "company",
    project_type: "web",
    images: ['/projects/cms-eksam/image-1.png', '/projects/cms-eksam/image-2.png', '/projects/cms-eksam/image-3.png', '/projects/cms-eksam/image-4.png'],
  },
  {
    id: Date.now() + Math.floor(Math.random() * 100000),
    key: "jurham",
    title: "JURHAM - Analisis Saham & Jurnal Trading",
    short_description:
      "Aplikasi FinTech full-stack dengan mesin kalkulasi khusus dan jurnal trading pribadi untuk membantu investor melacak serta menganalisis performa mereka.",
    description:
      "JURHAM adalah alat FinTech pribadi yang dirancang untuk memberdayakan investor pasar saham dengan wawasan berbasis data. Aplikasi ini menyediakan kalkulator kuat untuk menganalisis potensi trading dan jurnal detail untuk melacak performa historis, membantu pengguna membuat keputusan investasi yang lebih tepat.",
    role: "Full-Stack Developer",
    role_description:
      "Sebagai satu-satunya full-stack developer, saya bertanggung jawab atas seluruh aplikasi JURHAM. Saya merancang logika kalkulasi kompleks di backend, mendesain skema database untuk jurnal trading, dan mengembangkan seluruh antarmuka front-end di React untuk mewujudkan alat ini.",
    site_url: "https://jurham.id",
    repo_url: "",
    tech_stacks: ["JavaScript", "React", "Laravel", "PHP", "MySQL"],
    isAvailable: true,
    type: "company",
    project_type: "web",
    images: ['/projects/jurham/image-1.png', '/projects/jurham/image-2.png', '/projects/jurham/image-3.png', '/projects/jurham/image-4.png', '/projects/jurham/image-5.png'],
  },
  {
    id: Date.now() + Math.floor(Math.random() * 100000),
    key: "meetup",
    title: "Platform Meetup - Aplikasi Next.js Pertama",
    short_description:
      "Proyek dasar yang saya bangun untuk menguasai fitur inti Next.js, termasuk server-side rendering (SSR), routing berbasis file, dan deployment di Vercel.",
    description:
      "Aplikasi Meetup ini adalah proyek pertama saya yang saya bangun secara langsung dengan framework Next.js. Tujuan utamanya adalah melampaui tutorial dan mendapatkan pengalaman praktis di dunia nyata dalam membangun aplikasi React yang sepenuhnya server-rendered dari nol, meskipun sederhana.",
    role: "Sole Developer",
    role_description:
      "Saya bertanggung jawab atas seluruh proses pengembangan, mulai dari menyiapkan lingkungan Next.js, membangun komponen UI, hingga mendeploy produk akhir.",
    site_url: "https://nextjs-course-rosy-xi.vercel.app/",
    repo_url: "https://github.com/Faris-Rafi/meetup-app-next-js",
    tech_stacks: ["JavaScript", "Next.js", "MongoDB"],
    isAvailable: true,
    type: "personal",
    project_type: "web",
    images: ['/projects/meetup/image-1.png', '/projects/meetup/image-2.png', '/projects/meetup/image-3.png'],
  },
  {
    id: Date.now() + Math.floor(Math.random() * 100000),
    key: "ecommerce",
    title: "Keranjang Belanja E-commerce Vanilla JS",
    short_description:
      "Halaman produk e-commerce klasik dan fungsi keranjang belanja yang dibangun dengan JavaScript murni, diselesaikan sebagai tantangan dari Frontend Mentor.",
    description:
      "Proyek ini adalah solusi untuk tantangan populer dari Frontend Mentor, platform yang menyediakan spesifikasi desain profesional bagi developer untuk dibuat. Tujuannya adalah membuat halaman produk yang responsif dan interaktif dengan keranjang belanja yang berfungsi penuh, hanya menggunakan teknologi web dasar: HTML, CSS, dan JavaScript murni.",
    role: "Sole Developer",
    role_description:
      "Sebagai tantangan Frontend Mentor, saya bertanggung jawab atas seluruh implementasi, mulai dari menulis struktur HTML semantik, styling dengan CSS, hingga memrogram semua logika interaktif dengan JavaScript.",
    site_url: "https://faris-rafi.github.io/product-list-with-cart-main_frontend-mentor/",
    repo_url: "https://github.com/Faris-Rafi/product-list-with-cart-main_frontend-mentor",
    tech_stacks: ["JavaScript"],
    isAvailable: true,
    type: "personal",
    project_type: "web",
    images: ['/projects/e-commerce-cart/image-1.png', '/projects/e-commerce-cart/image-2.png'],
  },
  {
    id: Date.now() + Math.floor(Math.random() * 100000),
    key: "hotel",
    title: "Pemesanan Hotel - Sistem Manajemen Konten",
    short_description:
      "Dashboard administratif full-stack yang saya kembangkan untuk platform pemesanan hotel berbasis tim, memungkinkan staf mengelola seluruh konten dan operasi situs.",
    description:
      "Ini adalah proyek web besar pertama saya, yaitu membangun solusi lengkap untuk pemesanan hotel dan manajemen. Sistem ini terdiri dari website untuk tamu melakukan pemesanan dan Sistem Manajemen Konten (CMS) yang saya kembangkan untuk staf hotel.",
    role: "Sole Developer",
    role_description:
      "Saya bertanggung jawab atas seluruh aplikasi dari awal hingga akhir menggunakan PHP dan JavaScript murni. Proses ini mencakup pembuatan seluruh front-end dengan JavaScript murni, HTML, dan CSS untuk menyediakan antarmuka yang intuitif bagi staf, merancang skema database, dan membangun logika backend dengan PHP untuk menangani semua fungsi.",
    site_url: "",
    repo_url: "https://github.com/Faris-Rafi/Hotel-Booking-System-Website",
    tech_stacks: ["JavaScript", "PHP", "MySQL"],
    isAvailable: false,
    type: "personal",
    project_type: "web",
    images: ['/projects/hotelbooking/image-1.png', '/projects/hotelbooking/image-2.png', '/projects/hotelbooking/image-3.png', '/projects/hotelbooking/image-4.png', '/projects/hotelbooking/image-5.png', '/projects/hotelbooking/image-6.png'],
  },
];
