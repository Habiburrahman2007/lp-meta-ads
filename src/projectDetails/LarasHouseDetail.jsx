import ProjectCaseLayout from "../components/projects/ProjectCaseLayout";

export const project = {
  title: "Laras House",
  category: "Situs Perhotelan",
  heroImg: "/projects/laras.webp",
  tagline: "Situs penginapan bergaya Jawa yang menghadirkan pengalaman menginap tenang di Prawirotaman, Yogyakarta, dengan lima tipe kamar, suasana pendopo, serta layanan makanan khas Nusantara.",
  year: "2026",
  features: [
    "Presentasi lima tipe kamar: menampilkan pilihan Standard, Superior, Deluxe, Family, dan President Suite beserta karakter serta tarifnya.",
    "Informasi penginapan lengkap: menyajikan lokasi, waktu perjalanan, fasilitas, suasana, dan pilihan kamar dalam satu pengalaman situs yang terstruktur.",
    "Sorotan kuliner Laras: memperkenalkan Dapur Laras dan pengalaman makan malam bertema Jawa yang hangat.",
    "Panduan perjalanan: menyediakan informasi jarak ke bandara, Tugu Yogyakarta, Stasiun Tugu, dan Malioboro.",
  ],
  impact: [
    "Membangun identitas digital Laras House yang menonjolkan nuansa tradisional Jawa dan keramahan sebagai ciri utama.",
    "Memudahkan calon tamu memahami pilihan kamar, lokasi, dan pengalaman menginap sebelum melakukan pemesanan.",
  ],
  links: {
    live: "https://habiburrahman2007.github.io/laras-house/",
  },
};

export default function LarasHouseDetail({ onClose, mode }) {
  return (
    <ProjectCaseLayout
      project={project}
      onClose={onClose}
      closeLabel={mode === "modal" ? "Tutup" : "Kembali ke Beranda"}
      mode={mode}
    />
  );
}
