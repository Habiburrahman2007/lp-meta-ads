import ProjectCaseLayout from "../components/projects/ProjectCaseLayout";

export const project = {
  title: "Bali E-Visa Indonesia",
  category: "Profil Perusahaan",
  heroImg: "/projects/balievisa.webp",
  tagline: "Portal konsultasi visa profesional yang membantu warga negara asing memahami proses imigrasi Indonesia. Platform ini memudahkan wisatawan memperoleh dokumen yang diperlukan dengan proses yang praktis, cepat, dan andal.",
  year: "2025",
  stack: [
    "Laravel",
    "Filament",
    "Tailwind CSS"
  ],
  features: [
    "Layanan e-Visa on Arrival (e-VoA): Mempermudah proses pengajuan visa elektronik.",
    "Bantuan Arrival Card: Membantu wisatawan melengkapi dokumen kedatangan yang diwajibkan.",
    "Pembayaran Bali Tourist Levy: Menyediakan kanal khusus untuk membayar pajak wisata daerah.",
    "Konsultasi profesional: Memberikan panduan dan dukungan untuk memahami persyaratan imigrasi."
  ],
  impact: [
    "Platform masih berada pada tahap awal implementasi dan belum mencatat transaksi yang selesai.",
    "Dirancang sebagai penghubung tepercaya antara wisatawan internasional dan layanan imigrasi Indonesia."
  ],
  links: {
    live: "https://balievisaindonesia.com/",
    repo: "https://github.com/Habiburrahman2007/balievisa",
  },
};

export default function BaliEvisaDetail({ onClose, mode }) {
  return <ProjectCaseLayout project={project} onClose={onClose} closeLabel={mode === "modal" ? "Tutup" : "Kembali ke Beranda"} mode={mode} />;
}
