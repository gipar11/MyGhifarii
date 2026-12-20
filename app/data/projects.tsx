export interface Project {
  title: string;
  desc: string;
  detail: string;
  tech: string;
  type: "Web" | "Mobile" | "UI/UX";
  image: string;
  imgColor: string;
  link: string;
  repo?: string;
  year?: string;
  role?: string;
}

export const projectsData: Project[] = [
  {
    title: "AeroZenith",
    desc: "Platform web berbasis Laravel untuk manajemen data dan operasional.",
    detail:
      "AeroZenith adalah platform web manajemen data dan operasional berbasis Laravel. Mencakup modul autentikasi, CRUD data operasional, laporan ringkas, dan dashboard admin. Dibangun menggunakan Laravel, MySQL, dan Bootstrap dengan fokus pada kemudahan pengelolaan data harian.",
    tech: "Laravel • MySQL",
    type: "Web",
    imgColor: "bg-blue-900/40",
    image: "/aerozenith.jpg",
    link: "https://github.com/gipar11",
    repo: "https://github.com/gipar11",
    year: "2024",
    role: "Fullstack Developer",
  },
  {
    title: "UI/UX App Design",
    desc: "Desain aplikasi mobile untuk pemesanan makanan sehat menggunakan Figma.",
    detail:
      "Perancangan UI/UX aplikasi mobile pemesanan makanan sehat, mulai dari riset pengguna, wireframe, user flow, hingga high-fidelity prototype di Figma. Fokus pada kemudahan proses pemesanan dan tampilan visual yang bersih serta modern.",
    tech: "Figma • UI/UX Research",
    type: "UI/UX",
    imgColor: "bg-purple-900/40",
    image: "/logo figma.png",
    link: "https://www.linkedin.com/in/muhammad-ghifari-ar-rozaq/",
    year: "2024",
    role: "UI/UX Designer",
  },
  
  // ===== PROJECT MOBILE =====
    {
    title: "GoPlan",
    desc: "Aplikasi travel itinerary planner berbasis Gemini API untuk membantu menyusun rencana perjalanan otomatis.",
    detail:
      "GoPlan adalah aplikasi mobile web travel itinerary planner berbasis Gemini API yang dirancang untuk Generasi Z (18–27 tahun) dan wisatawan mandiri agar bisa menyusun rencana perjalanan secara otomatis, visual, dan efisien. Fitur utama: Explore Feed untuk inspirasi destinasi, Prompt Form (durasi 1–7 hari, anggaran, preferensi), Generator Itinerary Harian berbasis AI (pagi, siang, malam) dengan penyesuaian rute terdekat, Pemetaan & Rute (Google Maps API / OpenStreetMap), Budget Estimator, serta Manajemen Jadwal Pribadi yang bisa ditambah, diubah, dan disimpan. Fokus pada tahap pra-perencanaan tanpa pembayaran langsung, booking tiket/hotel, kolaborasi real-time, maupun live chat.",
    tech: "Flutter • Gemini API ",
    type: "Mobile",
    imgColor: "bg-emerald-900/40",
    image: "/logo-GoPlan.jpg",
    link: "https://friendly-mandazi-eb514b.netlify.app",
    repo: "https://github.com/gipar11",
    year: "2025",
    role: "Mobile Web Developer",
  },
    {
    title: "Our Healthy - Project SIM",
    desc: "Desain UI/UX aplikasi mobile kesehatan dan pemesanan makanan sehat menggunakan Figma.",
    detail:
      "Proyek desain UI/UX aplikasi mobile bertema kesehatan dan pemesanan makanan sehat. Mencakup riset pengguna, user flow, wireframe, hingga high-fidelity prototype di Figma. Fokus pada pengalaman pengguna yang mudah, alur pemesanan yang jelas, serta antarmuka yang bersih dan modern.",
    tech: "Figma • UI/UX Design • Prototyping",
    type: "UI/UX",
    imgColor: "",
    image: "/Ourhealty-logo.png",
    link: "https://www.figma.com/design/RZgGOC4FUbD87ZWOUN9inm/Our-Healthy---Project-SIM?node-id=0-1&t=EbLqTKDkG67rhxEa-1",
    repo: "",
    year: "2025",
    role: "UI/UX Designer",
  },
];