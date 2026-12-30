/**
 * ============================================================
 * FILE DATA MENU & PENGATURAN WEBSITE CATERING (menu-data.js)
 * ============================================================
 * Edit file ini untuk mengubah brand, WA, rekening, promo,
 * serta menambah/menghapus/mengubah harga paket menu.
 */

const CONFIG = {
  brandName: "DAPUR BRUTAL",
  tagline: "Catering Harian, Nasi Box, & Prasmanan Acara",
  whatsappNumber: "6281234567890", // Awali dengan 62 tanpa + atau spasi
  email: "order@dapurbrutal.id",
  address: "Jl. Contoh No. 123, Kota Anda",
  dpPercentage: 50,

  bankAccounts: [
    {
      bank: "BCA",
      number: "1234567890",
      holder: "A/N Dapur Brutal Catering",
    },
    {
      bank: "Mandiri",
      number: "098765432100",
      holder: "A/N Dapur Brutal Catering",
    },
  ],

  promoCodes: {
    HEMAT10: { type: "percent", value: 10, label: "Diskon 10%" },
    POTONG50K: { type: "fixed", value: 50000, label: "Potongan Rp50.000" },
    ACARA100K: { type: "fixed", value: 100000, label: "Potongan Rp100.000" },
  },
};

const CATEGORIES = [
  "Semua",
  "Nasi Box",
  "Prasmanan",
  "Coffee Break",
  "Tumpeng",
  "Aqiqah & Syukuran",
];

const MENU_PACKAGES = [
  // --- NASI BOX (5 Menu) ---
  {
    id: "nb-01",
    name: "Nasi Box Ayam Bakar Madu",
    category: "Nasi Box",
    price: 28000,
    minPax: 20,
    unit: "box",
    badge: "Best Seller",
    available: true,
    image: "https://via.placeholder.com/600x400?text=Ayam+Bakar+Madu",
    description:
      "Nasi putih pulen, ayam bakar madu, tahu tempe bacem, lalapan, sambal terasi, dan kerupuk.",
  },
  {
    id: "nb-02",
    name: "Nasi Box Rendang Sapi",
    category: "Nasi Box",
    price: 38000,
    minPax: 20,
    unit: "box",
    badge: "Favorit",
    available: true,
    image: "https://via.placeholder.com/600x400?text=Rendang+Sapi",
    description:
      "Nasi putih, rendang daging sapi empuk, sayur nangka, sambal ijo, dan kerupuk udang.",
  },
  {
    id: "nb-03",
    name: "Nasi Box Ayam Geprek Sambal Korek",
    category: "Nasi Box",
    price: 25000,
    minPax: 20,
    unit: "box",
    badge: "Hemat",
    available: true,
    image: "https://via.placeholder.com/600x400?text=Ayam+Geprek",
    description:
      "Nasi putih, ayam crispy geprek, sambal korek pedas nampol, timun segar, dan kerupuk.",
  },
  {
    id: "nb-04",
    name: "Nasi Box Ikan Nila Bakar",
    category: "Nasi Box",
    price: 32000,
    minPax: 20,
    unit: "box",
    badge: "",
    available: true,
    image: "https://via.placeholder.com/600x400?text=Nila+Bakar",
    description:
      "Nasi putih, ikan nila bakar kecap, cah kangkung, tahu goreng, sambal dabu-dabu, dan kerupuk.",
  },
  {
    id: "nb-05",
    name: "Nasi Box Bento Chicken Teriyaki",
    category: "Nasi Box",
    price: 35000,
    minPax: 15,
    unit: "box",
    badge: "Baru",
    available: true,
    image: "https://via.placeholder.com/600x400?text=Chicken+Teriyaki",
    description:
      "Nasi putih wijen, chicken teriyaki, salad mayo segar, egg roll, dan saus sambal.",
  },

  // --- PRASMANAN (4 Menu) ---
  {
    id: "pr-01",
    name: "Prasmanan Silver Acara",
    category: "Prasmanan",
    price: 65000,
    minPax: 50,
    unit: "pax",
    badge: "",
    available: true,
    image: "https://via.placeholder.com/600x400?text=Prasmanan+Silver",
    description:
      "Nasi putih, 1 sup, 1 olahan ayam, 1 olahan daging/ikan, cah sayur, buah potong, kerupuk, dan air mineral.",
  },
  {
    id: "pr-02",
    name: "Prasmanan Gold Premium",
    category: "Prasmanan",
    price: 95000,
    minPax: 50,
    unit: "pax",
    badge: "Rekomendasi",
    available: true,
    image: "https://via.placeholder.com/600x400?text=Prasmanan+Gold",
    description:
      "Paket lengkap dengan 2 lauk utama (sapi & ayam/ikan), nasi goreng spesial, sup, salad, dessert puding, dan free es buah.",
  },
  {
    id: "pr-03",
    name: "Prasmanan Nusantara Tradisional",
    category: "Prasmanan",
    price: 75000,
    minPax: 50,
    unit: "pax",
    badge: "Best Seller",
    available: true,
    image: "https://via.placeholder.com/600x400?text=Prasmanan+Nusantara",
    description:
      "Nasi putih, nasi liwet, ayam goreng lengkuas, semur daging, urap sayur, sambal goreng kentang, kerupuk, dan es cendol.",
  },
  {
    id: "pr-04",
    name: "Prasmanan Wedding Platinum",
    category: "Prasmanan",
    price: 125000,
    minPax: 100,
    unit: "pax",
    badge: "VIP",
    available: true,
    image: "https://via.placeholder.com/600x400?text=Wedding+Platinum",
    description:
      "Buffet mewah dengan 3 lauk utama, 2 pondokan gubukan, sup kimlo, aneka dessert, fruit punch, dan peralatan lengkap.",
  },

  // --- COFFEE BREAK (3 Menu) ---
  {
    id: "cb-01",
    name: "Coffee Break Standar",
    category: "Coffee Break",
    price: 22000,
    minPax: 25,
    unit: "pax",
    badge: "",
    available: true,
    image: "https://via.placeholder.com/600x400?text=Coffee+Break+Standar",
    description:
      "2 snack gurih, 1 snack manis, air mineral gelas, serta seduhan kopi & teh hangat.",
  },
  {
    id: "cb-02",
    name: "Coffee Break Executive Meeting",
    category: "Coffee Break",
    price: 35000,
    minPax: 20,
    unit: "pax",
    badge: "Favorit",
    available: true,
    image: "https://via.placeholder.com/600x400?text=Coffee+Break+Exec",
    description:
      "Croissant mini, risoles mayo, fruit tartlet, kopi seduh/gula aren, teh premium, dan infused water.",
  },
  {
    id: "cb-03",
    name: "Snack Box Arisan & Pengajian",
    category: "Coffee Break",
    price: 16000,
    minPax: 30,
    unit: "box",
    badge: "Hemat",
    available: true,
    image: "https://via.placeholder.com/600x400?text=Snack+Box",
    description:
      "Lemper ayam, bolu kukus pandan, pastel sayur, dan air mineral gelas dalam kemasan box rapi.",
  },

  // --- TUMPENG (3 Menu) ---
  {
    id: "tp-01",
    name: "Tumpeng Kuning Mini (10 Porsi)",
    category: "Tumpeng",
    price: 450000,
    minPax: 1,
    unit: "paket",
    badge: "Baru",
    available: true,
    image: "https://via.placeholder.com/600x400?text=Tumpeng+Mini+10",
    description:
      "Nasi kuning harum, ayam goreng lengkuas, telur balado, perkedel, kering tempe, urap, dan sambal.",
  },
  {
    id: "tp-02",
    name: "Tumpeng Sedang Syukuran (20 Porsi)",
    category: "Tumpeng",
    price: 850000,
    minPax: 1,
    unit: "paket",
    badge: "Best Seller",
    available: true,
    image: "https://via.placeholder.com/600x400?text=Tumpeng+20+Porsi",
    description:
      "Nasi kuning/liwet tampah besar, ayam bakar/goreng, empal gepuk, mie goreng, perkedel, telur pindang, dan sambal.",
  },
  {
    id: "tp-03",
    name: "Tumpeng Nasi Box Satuan",
    category: "Tumpeng",
    price: 40000,
    minPax: 15,
    unit: "box",
    badge: "",
    available: true,
    image: "https://via.placeholder.com/600x400?text=Tumpeng+Satuan",
    description:
      "Tumpeng nasi kuning porsi personal dalam box mika bening lengkap dengan lauk komplit dan hiasan daun pisang.",
  },

  // --- AQIQAH & SYUKURAN (3 Menu) ---
  {
    id: "aq-01",
    name: "Paket Aqiqah Hemat (50 Box)",
    category: "Aqiqah & Syukuran",
    price: 2100000,
    minPax: 1,
    unit: "paket",
    badge: "Hemat",
    available: true,
    image: "https://via.placeholder.com/600x400?text=Aqiqah+Hemat",
    description:
      "1 ekor kambing dimasak sate/gulai, lengkap dengan nasi box putih, acar, kerupuk, buah pisang, dan sertifikat aqiqah.",
  },
  {
    id: "aq-02",
    name: "Paket Aqiqah Lengkap (100 Box)",
    category: "Aqiqah & Syukuran",
    price: 3900000,
    minPax: 1,
    unit: "paket",
    badge: "Rekomendasi",
    available: true,
    image: "https://via.placeholder.com/600x400?text=Aqiqah+Lengkap",
    description:
      "2 ekor kambing olahan sate & gulai/tongseng, nasi kebuli/putih, acar, sambal, puding, dan gratis kartu ucapan.",
  },
  {
    id: "aq-03",
    name: "Nasi Kebuli Kambing Box",
    category: "Aqiqah & Syukuran",
    price: 48000,
    minPax: 15,
    unit: "box",
    badge: "Favorit",
    available: true,
    image: "https://via.placeholder.com/600x400?text=Nasi+Kebuli",
    description:
      "Nasi kebuli beras basmati wangi rempah, daging kambing panggang empuk, acar nanas, sambal goreng, dan emping.",
  },
];

const ADDONS = [
  {
    id: "ad-01",
    name: "Es Teh Manis / Lemon Tea",
    price: 5000,
    unit: "cup",
  },
  {
    id: "ad-02",
    name: "Puding Cokelat Vla",
    price: 8000,
    unit: "cup",
  },
  {
    id: "ad-03",
    name: "Buah Potong Segar",
    price: 6000,
    unit: "porsi",
  },
  {
    id: "ad-04",
    name: "Kerupuk Udang Premium",
    price: 4000,
    unit: "porsi",
  },
];
