export const PROJECT_META = [
  {
    id: 1,
    slug: "bali-evisa-indonesia",
    title: "Bali E-Visa Indonesia",
    category: "Profil Perusahaan",
    color: "bg-cyan-400",
    img: "/projects/balievisa.webp",
  },
  {
    id: 3,
    slug: "hifdz-tracker",
    title: "Hifdz Tracker",
    category: "Manajemen Sistem",
    color: "bg-teal-400",
    img: "/projects/hifdz.webp",
  },
  {
    id: 5,
    slug: "homestay-in-jogja",
    title: "Homestay in Jogja",
    category: "Situs Perhotelan",
    color: "bg-teal-400",
    img: "/projects/homestay_in_jogja.webp",
  },
];

export const PROJECT_META_BY_SLUG = PROJECT_META.reduce((accumulator, item) => {
  accumulator[item.slug] = item;
  return accumulator;
}, {});
