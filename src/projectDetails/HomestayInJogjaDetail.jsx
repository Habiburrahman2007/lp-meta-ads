import ProjectCaseLayout from "../components/projects/ProjectCaseLayout";

export const project = {
  title: "Homestay in Jogja",
  category: "Situs Perhotelan",
  heroImg: "/projects/homestay_in_jogja.webp",
  tagline: "Situs web yang menampilkan homestay nyaman di Yogyakarta untuk wisatawan dan keluarga. Situs ini menonjolkan suasana seperti di rumah, fasilitas modern, serta akses mudah ke Malioboro, Kraton, Alun-Alun, dan Stasiun Tugu.",
  year: "2025",
  stack: [],
  features: [
    "Tampilan homestay: memperkenalkan unit akomodasi yang tersedia dan suasananya yang nyaman seperti di rumah.",
    "Informasi fasilitas: menampilkan fasilitas modern yang dapat digunakan tamu.",
    "Informasi lokasi: menonjolkan akses praktis ke destinasi Yogyakarta seperti Malioboro, Kraton, Alun-Alun, dan Stasiun Tugu.",
    "Informasi untuk tamu: memperkenalkan akomodasi sebagai pilihan liburan bagi keluarga.",
  ],
  impact: [
    "Memberikan kehadiran daring khusus agar calon tamu dapat melihat informasi akomodasi.",
    "Menyampaikan fasilitas, suasana nyaman, dan kedekatan properti dengan berbagai destinasi populer di Yogyakarta.",
  ],
  links: {
    live: "https://homestayinjogja.com/",
  },
};

export default function HomestayInJogjaDetail({ onClose, mode }) {
  return (
    <ProjectCaseLayout
      project={project}
      onClose={onClose}
      closeLabel={mode === "modal" ? "Tutup" : "Kembali ke Beranda"}
      mode={mode}
    />
  );
}
