import ProjectCaseLayout from "../components/projects/ProjectCaseLayout";

export const project = {
  title: "Elevate English",
  category: "Situs Pendidikan",
  heroImg: "/projects/english.webp",
  tagline: "Situs kursus bahasa Inggris premium yang membantu pelajar dan profesional menemukan program belajar yang tepat, membangun kefasihan, dan meningkatkan kepercayaan diri.",
  year: "2026",
  features: [
    "Program pembelajaran: menampilkan pilihan General English, Conversation, Business English, serta persiapan IELTS dan TOEFL.",
    "Metode belajar terstruktur: menjelaskan alur Kenali, Rancang, Pelajari, dan Kuasai untuk mendukung perkembangan siswa.",
    "Pilihan konsultasi: memberikan jalur bagi calon peserta untuk memulai pembelajaran melalui konsultasi gratis.",
    "Informasi akademi: menyajikan pengalaman pengajar, metode interaktif, kelas online maupun offline, dan FAQ.",
  ],
  impact: [
    "Menyediakan informasi kursus yang mudah dipahami bagi pelajar dan profesional dengan berbagai tujuan belajar.",
    "Memperkuat citra Elevate English sebagai lembaga pembelajaran modern yang berfokus pada perkembangan dan kepercayaan diri siswa.",
  ],
  links: {
    live: "https://elevateyourenglish.lovable.app/",
  },
};

export default function ElevateEnglishDetail({ onClose, mode }) {
  return (
    <ProjectCaseLayout
      project={project}
      onClose={onClose}
      closeLabel={mode === "modal" ? "Tutup" : "Kembali ke Beranda"}
      mode={mode}
    />
  );
}
