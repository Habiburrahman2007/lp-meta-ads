import ProjectCaseLayout from "../components/projects/ProjectCaseLayout";

export const project = {
  title: "Hifdz Tracker",
  category: "Manajemen Sistem",
  heroImg: "/projects/hifdz.webp",
  tagline: "Sistem manajemen digital untuk memodernisasi pemantauan kemajuan hafalan Al-Qur'an (tahfidz) di lingkungan pesantren. Platform ini menggantikan pencatatan manual dengan solusi digital terpusat demi meningkatkan efisiensi dan akurasi data.",
  year: "2025",
  stack: ["Laravel", "Tailwind CSS"],
  features: [
    "Dasbor terpusat: menyajikan statistik hafalan santri secara menyeluruh dalam satu platform.",
    "Pelacakan hafalan dan kelancaran: membantu pengajar mencatat kemajuan harian serta tingkat kelancaran (itqan) setiap santri secara terperinci.",
    "Manajemen kehadiran: sistem absensi digital terpadu untuk memantau kedisiplinan santri.",
    "Akses data real-time: memungkinkan pihak terkait melihat perkembangan hafalan kapan saja.",
  ],
  impact: [
    "Platform ini mendukung digitalisasi administrasi pesantren, meningkatkan keamanan data, dan menyederhanakan proses evaluasi santri.",
    "Ke depannya, platform ini berpotensi dikembangkan dengan fitur seperti laporan kemajuan otomatis untuk orang tua atau integrasi dengan sistem manajemen sekolah yang lebih luas.",
  ],
  links: {
    live: "https://hifdztracker.muhhabib.my.id/",
    repo: "https://github.com/Habiburrahman2007/hifdz-tracker",
  },
};

export default function HifdzTrackerDetail({ onClose, mode }) {
  return (
    <ProjectCaseLayout
      project={project}
      onClose={onClose}
      closeLabel={mode === "modal" ? "Tutup" : "Kembali ke Beranda"}
      mode={mode}
    />
  );
}
