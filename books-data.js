/**
 * ============================================================================
 * RAK AKSARA Ã¢â‚¬â€ DATABASE IDENTITAS, TOKO, KATEGORI & 120 BUKU
 * ============================================================================
 * CARA EDIT MUDAH:
 * 1. Ubah Nama & NIM Anda pada bagian STUDENT_INFO di bawah ini.
 * 2. Ubah nomor WhatsApp atau alamat toko pada bagian STORE_CONFIG.
 * 3. Untuk mengubah judul, penulis, harga, atau sinopsis buku:
 *    Cari buku di daftar BOOKS, lalu ubah nilai title, author, price, dll.
 * 4. Untuk sampul buku:
 *    - Biarkan `image: "auto"` agar gambar sampul OTOMATIS berubah mengikuti
 *      judul & penulis baru yang Anda tulis.
 *    - Atau ganti dengan path foto Anda sendiri, misal: `image: "assets/books/foto.jpg"`.
 * ============================================================================
 */

const STUDENT_INFO = {
  name: "Arcella Gita Ramadhani",
  nim: "062502095",
  course: "Capstone Project Web Development"
};

const STORE_CONFIG = {
  name: "Rak Aksara",
  tagline: "Teman Setia di Setiap Halaman.",
  whatsapp: "6281234567890",
  email: "halo@rakaksara.id",
  address: "Jl. Ir. Soekarno No. 69, Madegondo, Solo Baru, Sukoharjo 57552 (Area Kampus USH)",
  hours: "Senin - Jumat, 08.00 - 17.00 WIB",
  promoCode: "AKSARA15",
  promoDiscountRate: 0.15,
  giftWrapFee: 10000
};

const CATEGORIES = [
  { id: "fiksi-sastra", name: "Fiksi & Sastra", icon: "Ã°Å¸â€œÅ“", sub: ["Sastra Indonesia", "Sastra Terjemahan", "Klasik Nusantara"], desc: "Karya sastra bermutu, prosa mendalam, dan warisan literasi klasik." },
  { id: "novel", name: "Novel", icon: "Ã°Å¸â€œâ€“", sub: ["Fantasi & Petualangan", "Inspiratif", "Misteri & Hangat", "Romansa & Kehidupan"], desc: "Cerita memikat mulai dari romansa, petualangan, hingga drama keluarga." },
  { id: "pengembangan-diri", name: "Pengembangan Diri", icon: "Ã°Å¸Å’Â±", sub: ["Kebiasaan & Produktivitas", "Filosofi Hidup", "Komunikasi"], desc: "Panduan membangun kebiasaan positif, ketenangan batin, dan kepercayaan diri." },
  { id: "bisnis-ekonomi", name: "Bisnis & Ekonomi", icon: "Ã°Å¸â€™Â¼", sub: ["Keuangan Pribadi", "Investasi", "Kewirausahaan"], desc: "Literasi finansial, mindset kekayaan, dan strategi membangun usaha." },
  { id: "pendidikan-referensi", name: "Pendidikan & Referensi", icon: "Ã°Å¸Å½â€œ", sub: ["Bahasa & Tata Bahasa", "Penulisan Akademik", "Metodologi Riset"], desc: "Buku acuan pelajar, mahasiswa, peneliti, dan pembelajar mandiri." },
  { id: "agama-spiritualitas", name: "Agama & Spiritualitas", icon: "Ã°Å¸Å’â„¢", sub: ["Motivasi Islami", "Refleksi Hati", "Kajian Spiritual"], desc: "Bacaan penyejuk jiwa, penguatan iman, dan hikmah kehidupan." },
  { id: "sejarah-biografi", name: "Sejarah & Biografi", icon: "Ã°Å¸Ââ€ºÃ¯Â¸Â", sub: ["Sejarah Dunia", "Sejarah Nusantara", "Biografi Tokoh", "Sejarah Pemikiran"], desc: "Jejak tokoh inspiratif dan catatan penting peradaban umat manusia." },
  { id: "komik-manga", name: "Komik & Manga", icon: "Ã¢Å¡Â¡", sub: ["Shonen", "Action Fantasy", "Komedi & Keluarga", "Misteri & Detektif"], desc: "Serial manga Jepang terbitan resmi Elex Media & m&c! yang digemari." },
  { id: "buku-anak", name: "Buku Anak", icon: "Ã°Å¸Å½Â¨", sub: ["Dongeng & Fabel", "Ensiklopedia Cilik", "Cerita Rakyat", "Aktivitas & Edukasi"], desc: "Bacaan penuh warna yang menumbuhkan imajinasi dan budi pekerti anak." },
  { id: "sains-teknologi", name: "Sains & Teknologi", icon: "Ã°Å¸â€Â­", sub: ["Astronomi & Fisika", "Pemrograman & AI", "Sains Populer"], desc: "Menjelajahi rahasia alam semesta hingga logika pemrograman modern." },
  { id: "seni-kreativitas", name: "Seni & Kreativitas", icon: "Ã°Å¸â€“Å’Ã¯Â¸Â", sub: ["Desain Grafis", "Ilustrasi", "Kreativitas Berkarya", "Fotografi"], desc: "Referensi tipografi, sketsa cat air, fotografi, dan inspirasi kreatif." },
  { id: "politik-sosial", name: "Politik & Sosial", icon: "Ã¢Å¡â€“Ã¯Â¸Â", sub: ["Filsafat Sosial", "Ekonomi Politik", "Refleksi Kebangsaan"], desc: "Kajian kritis tata kelola negara, masyarakat, dan gagasan kebangsaan." }
];

const BOOKS = [
  // =========================================================================
  // 1. KATEGORI: FIKSI & SASTRA (10 BUKU)
  // =========================================================================
  {
    id: 1, title: "Bumi Manusia", author: "Pramoedya Ananta Toer",
    category: "Fiksi & Sastra", subcategory: "Klasik Nusantara",
    publisher: "Lentera Dipantara", year: 2022, isbn: "978-979-97312-3-4", pages: 535,
    price: 145000, discountPrice: 123250, stock: 24, soldCount: 2890, addedDate: "2026-10-10",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Roman pembuka Tetralogi Buru yang mengisahkan pergulatan Minke, seorang pemuda pribumi terpelajar di masa kolonial Hindia Belanda, dalam mempertahankan martabat dan cintanya."
  },
  {
    id: 2, title: "Laut Bercerita", author: "Leila S. Chudori",
    category: "Fiksi & Sastra", subcategory: "Sastra Indonesia",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-602-424-694-5", pages: 394,
    price: 115000, discountPrice: 97750, stock: 38, soldCount: 4120, addedDate: "2026-11-01",
    image: "assets/books/laut-bercerita.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kisah persahabatan, pengkhianatan, dan kehilangan keluarga para aktivis mahasiswa tahun 1998 yang dituturkan dengan puitis dan menyayat hati."
  },
  {
    id: 3, title: "Gadis Kretek", author: "Ratih Kumala",
    category: "Fiksi & Sastra", subcategory: "Sastra Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-979-22-8141-5", pages: 280,
    price: 95000, discountPrice: null, stock: 29, soldCount: 2310, addedDate: "2026-11-12",
    image: "assets/books/gadis-kretek.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Penelusuran rahasia masa lalu seorang juragan kretek melalui kisah cinta, persaingan dagang, dan jejak sejarah industri kretek di Jawa."
  },
  {
    id: 37, title: "Cantik Itu Luka", author: "Eka Kurniawan",
    category: "Fiksi & Sastra", subcategory: "Sastra Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-03-6651-7", pages: 505,
    price: 138000, discountPrice: 117300, stock: 22, soldCount: 2680, addedDate: "2026-11-15",
    image: "assets/books/cantik-itu-luka.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Sastra realisme magis mendunia tentang Dewi Ayu dan anak-anaknya yang memadukan sejarah kolonial, mitos, dan tragedi keluarga di kota fiktif Halimunda."
  },
  {
    id: 38, title: "Ronggeng Dukuh Paruk", author: "Ahmad Tohari",
    category: "Fiksi & Sastra", subcategory: "Klasik Nusantara",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-979-22-0196-3", pages: 406,
    price: 115000, discountPrice: null, stock: 19, soldCount: 2140, addedDate: "2026-10-19",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Trilogi legendaris mengenai Srintil, sang penari ronggeng desa kecil, serta pergolakan batin, adat, dan kemanusiaan di pedesaan Jawa."
  },
  {
    id: 61, title: "Saman", author: "Ayu Utami",
    category: "Fiksi & Sastra", subcategory: "Sastra Indonesia",
    publisher: "Kepustakaan Populer Gramedia", year: 2022, isbn: "978-979-91-0024-5", pages: 216,
    price: 95000, discountPrice: null, stock: 24, soldCount: 1850, addedDate: "2026-10-14",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Novel pembaharu sastra Indonesia modern yang menyoroti persahabatan empat perempuan dan perjuangan aktivis di era Orde Baru."
  },
  {
    id: 62, title: "Entrok", author: "Okky Madasari",
    category: "Fiksi & Sastra", subcategory: "Sastra Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-979-22-5588-1", pages: 288,
    price: 105000, discountPrice: null, stock: 21, soldCount: 1620, addedDate: "2026-11-03",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Potret keteguhan perempuan Jawa bernama Marni yang berjuang melawan kemiskinan dan stigma sosial demi kemandirian hidup."
  },
  {
    id: 63, title: "Pulang", author: "Leila S. Chudori",
    category: "Fiksi & Sastra", subcategory: "Sastra Indonesia",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-979-91-0515-8", pages: 464,
    price: 125000, discountPrice: 106250, stock: 27, soldCount: 2540, addedDate: "2026-11-07",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kisah para eksil politik Indonesia di Paris pasca-1965 yang terus memelihara kerinduan untuk pulang ke tanah air."
  },
  {
    id: 64, title: "Amba", author: "Laksmi Pamuntjak",
    category: "Fiksi & Sastra", subcategory: "Sastra Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-979-22-8789-9", pages: 560,
    price: 145000, discountPrice: null, stock: 16, soldCount: 1490, addedDate: "2026-10-01",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah cinta epik antara Amba dan Bhisma yang terinspirasi epos Mahabharata dengan latar sejarah Indonesia di Pulau Buru."
  },
  {
    id: 65, title: "Orang-Orang Bloomington", author: "Budi Darma",
    category: "Fiksi & Sastra", subcategory: "Sastra Terjemahan",
    publisher: "Noura Books", year: 2023, isbn: "978-623-242-054-0", pages: 272,
    price: 98000, discountPrice: null, stock: 18, soldCount: 1320, addedDate: "2026-11-18",
    image: "assets/books/orang-orang-bloomington.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Kumpulan cerpen klasik Budi Darma yang mengupas kesepian dan sisi psikologis manusia di kota pelajar Amerika Serikat."
  },

  // =========================================================================
  // 2. KATEGORI: NOVEL (10 BUKU)
  // =========================================================================
  {
    id: 4, title: "Bumi", author: "Tere Liye",
    category: "Novel", subcategory: "Fantasi & Petualangan",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-602-03-0112-9", pages: 440,
    price: 109000, discountPrice: 92650, stock: 42, soldCount: 3650, addedDate: "2026-10-18",
    image: "assets/books/bumi.jpg", isFeatured: true, isRecommended: false, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Pembuka serial petualangan dunia paralel Raib, Seli, dan Ali. Menggabungkan persahabatan remaja dengan kekuatan klan kuno yang memukau."
  },
  {
    id: 5, title: "Laskar Pelangi", author: "Andrea Hirata",
    category: "Novel", subcategory: "Inspiratif",
    publisher: "Bentang Pustaka", year: 2021, isbn: "978-979-3062-79-2", pages: 529,
    price: 99000, discountPrice: null, stock: 31, soldCount: 3120, addedDate: "2026-09-25",
    image: "assets/books/laskar-pelangi.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah sepuluh anak Belitung di SD Muhammadiyah yang penuh semangat mengejar mimpi di tengah keterbatasan fasilitas dan kemiskinan."
  },
  {
    id: 6, title: "Keajaiban Toko Kelontong Namiya", author: "Keigo Higashino",
    category: "Novel", subcategory: "Misteri & Hangat",
    publisher: "Gramedia Pustaka Utama", year: 2024, isbn: "978-602-06-4829-3", pages: 400,
    price: 130000, discountPrice: 110500, stock: 19, soldCount: 2540, addedDate: "2026-11-22",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Tiga pemuda bersembunyi di toko kelontong tua dan menemukan kotak surat yang terhubung lintas waktu dengan masa lalu."
  },
  {
    id: 39, title: "Hujan", author: "Tere Liye",
    category: "Novel", subcategory: "Inspiratif",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-03-2478-4", pages: 320,
    price: 99000, discountPrice: 84150, stock: 37, soldCount: 3840, addedDate: "2026-11-04",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kisah Lail dan Esok di masa depan tentang persahabatan, pengorbanan, bencana alam, serta pilihan melupakan atau merawat kenangan."
  },
  {
    id: 40, title: "Perahu Kertas", author: "Dee Lestari",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Bentang Pustaka", year: 2022, isbn: "978-602-291-125-8", pages: 444,
    price: 110000, discountPrice: null, stock: 25, soldCount: 2790, addedDate: "2026-10-22",
    image: "assets/books/perahu-kertas.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Pertemuan Kugy si pemimpi dengan Keenan si pelukis berbakat yang membawa mereka mengarungi persahabatan, cinta, dan panggilan jiwa."
  },
  {
    id: 66, title: "Negeri 5 Menara", author: "Ahmad Fuadi",
    category: "Novel", subcategory: "Inspiratif",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-979-22-4861-6", pages: 423,
    price: 108000, discountPrice: null, stock: 28, soldCount: 2980, addedDate: "2026-10-09",
    image: "assets/books/negeri-5-menara.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah Alif dan lima sahabat pondok pesantren dengan mantra sakti 'Man Jadda Wajada' dalam menggapai mimpi hingga ke luar negeri."
  },
  {
    id: 67, title: "5 cm", author: "Donny Dhirgantoro",
    category: "Novel", subcategory: "Inspiratif",
    publisher: "Grasindo", year: 2023, isbn: "978-979-759-151-9", pages: 381,
    price: 115000, discountPrice: 97750, stock: 33, soldCount: 3110, addedDate: "2026-10-26",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Petualangan lima sahabat mendaki puncak Mahameru yang merayakan persahabatan, cinta, dan kecintaan pada tanah air Indonesia."
  },
  {
    id: 68, title: "Dilan: Dia adalah Dilanku Tahun 1990", author: "Pidi Baiq",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Pastel Books", year: 2022, isbn: "978-602-7870-41-3", pages: 332,
    price: 89000, discountPrice: null, stock: 35, soldCount: 3420, addedDate: "2026-09-28",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah cinta remaja Bandung tahun 1990 antara Milea dan Dilan yang jenaka, puitis, dan penuh nostalgia masa SMA."
  },
  {
    id: 69, title: "Pulang-Pergi", author: "Tere Liye",
    category: "Novel", subcategory: "Fantasi & Petualangan",
    publisher: "Sabak Grip", year: 2023, isbn: "978-623-95545-2-1", pages: 417,
    price: 99000, discountPrice: null, stock: 26, soldCount: 2450, addedDate: "2026-11-13",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Kelanjutan aksi Bujang di dunia shadow economy yang mempertemukan strategi tajam, persaudaraan, dan pertarungan lintas benua."
  },
  {
    id: 70, title: "The Midnight Library", author: "Matt Haig",
    category: "Novel", subcategory: "Misteri & Hangat",
    publisher: "Gramedia Pustaka Utama", year: 2024, isbn: "978-602-06-5321-1", pages: 368,
    price: 118000, discountPrice: 100300, stock: 22, soldCount: 2610, addedDate: "2026-11-24",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Di antara hidup dan mati terdapat perpustakaan ajaib tempat Nora Seed mencoba berbagai kemungkinan jalan hidup yang pernah ia sesali."
  },

  // =========================================================================
  // 3. KATEGORI: PENGEMBANGAN DIRI (10 BUKU)
  // =========================================================================
  {
    id: 7, title: "Atomic Habits", author: "James Clear",
    category: "Pengembangan Diri", subcategory: "Kebiasaan & Produktivitas",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-3317-6", pages: 352,
    price: 108000, discountPrice: 86400, stock: 54, soldCount: 5190, addedDate: "2026-10-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Metode praktis membangun kebiasaan baik lewat perbaikan 1% setiap hari, sistem cue-craving-response-reward, serta penghapusan kebiasaan buruk."
  },
  {
    id: 8, title: "Filosofi Teras", author: "Henry Manampiring",
    category: "Pengembangan Diri", subcategory: "Filosofi Hidup",
    publisher: "Penerbit Buku Kompas", year: 2024, isbn: "978-602-412-518-9", pages: 346,
    price: 98000, discountPrice: 83300, stock: 46, soldCount: 4410, addedDate: "2026-11-08",
    image: "assets/books/filosofi-teras.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Pengenalan filsafat Stoikisme Yunani-Romawi kuno dalam bahasa santai untuk mengatasi overthinking, kecemasan, dan emosi negatif masa kini."
  },
  {
    id: 9, title: "Bicara Itu Ada Seninya", author: "Oh Su Hyang",
    category: "Pengembangan Diri", subcategory: "Komunikasi",
    publisher: "Bhuana Ilmu Populer", year: 2023, isbn: "978-602-455-392-0", pages: 238,
    price: 88000, discountPrice: null, stock: 33, soldCount: 2740, addedDate: "2026-11-18",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Rahasia komunikasi efektif untuk memengaruhi lawan bicara, berbicara percaya diri di depan publik, dan membangun relasi hangat."
  },
  {
    id: 41, title: "The Subtle Art of Not Giving a F*ck", author: "Mark Manson",
    category: "Pengembangan Diri", subcategory: "Filosofi Hidup",
    publisher: "Gramedia Widiasarana Indonesia", year: 2023, isbn: "978-602-452-698-6", pages: 246,
    price: 89000, discountPrice: 75650, stock: 44, soldCount: 4620, addedDate: "2026-10-29",
    image: "assets/books/The-subtle-art-of-not-giving-a-fck.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Pendekatan jujur dan segar untuk memilih hal-hal yang benar-benar penting dalam hidup agar tidak habis energi oleh kecemasan sepele."
  },
  {
    id: 42, title: "You Do You", author: "Fellexandro Ruby",
    category: "Pengembangan Diri", subcategory: "Kebiasaan & Produktivitas",
    publisher: "Gramedia Pustaka Utama", year: 2024, isbn: "978-602-06-4910-8", pages: 252,
    price: 128000, discountPrice: null, stock: 30, soldCount: 2940, addedDate: "2026-11-21",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Panduan menemukan ikigai, merancang karier bermakna, serta bereksperimen dengan potensi diri bagi generasi muda Indonesia."
  },
  {
    id: 71, title: "The 7 Habits of Highly Effective People", author: "Stephen R. Covey",
    category: "Pengembangan Diri", subcategory: "Kebiasaan & Produktivitas",
    publisher: "Dunamis Publishing", year: 2022, isbn: "978-979-1079-54-9", pages: 480,
    price: 135000, discountPrice: null, stock: 22, soldCount: 2340, addedDate: "2026-10-12",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Tujuh kebiasaan manusia efektif untuk membangun kepemimpinan pribadi, manajemen prioritas, dan sinergi dalam tim."
  },
  {
    id: 72, title: "How to Win Friends and Influence People", author: "Dale Carnegie",
    category: "Pengembangan Diri", subcategory: "Komunikasi",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-3120-2", pages: 312,
    price: 85000, discountPrice: 72250, stock: 39, soldCount: 3180, addedDate: "2026-10-15",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Prinsip klasik membina relasi tulus, menjadi pendengar yang baik, dan berkomunikasi secara persuasif di dunia kerja maupun sosial."
  },
  {
    id: 73, title: "Deep Work", author: "Cal Newport",
    category: "Pengembangan Diri", subcategory: "Kebiasaan & Produktivitas",
    publisher: "Gramedia Pustaka Utama", year: 2024, isbn: "978-602-06-5501-7", pages: 304,
    price: 110000, discountPrice: null, stock: 26, soldCount: 2050, addedDate: "2026-11-20",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Strategi melatih fokus mendalam tanpa gangguan notifikasi agar mampu menghasilkan karya bernilai tinggi lebih cepat."
  },
  {
    id: 74, title: "The Power of Now", author: "Eckhart Tolle",
    category: "Pengembangan Diri", subcategory: "Filosofi Hidup",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-03-8891-5", pages: 272,
    price: 105000, discountPrice: null, stock: 20, soldCount: 1890, addedDate: "2026-10-21",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Panduan kesadaran penuh (mindfulness) untuk melepaskan beban penyesalan masa lalu dan kekhawatiran masa depan."
  },
  {
    id: 75, title: "Ikigai: The Japanese Secret to a Long and Happy Life", author: "Hector Garcia & Francesc Miralles",
    category: "Pengembangan Diri", subcategory: "Filosofi Hidup",
    publisher: "Renebook", year: 2023, isbn: "978-623-6083-12-3", pages: 240,
    price: 88000, discountPrice: 74800, stock: 34, soldCount: 2810, addedDate: "2026-11-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Menemukan alasan bangun di pagi hari dari kebiasaan penduduk Okinawa agar hidup lebih bermakna, sehat, dan berumur panjang."
  },

  // =========================================================================
  // 4. KATEGORI: BISNIS & EKONOMI (10 BUKU)
  // =========================================================================
  {
    id: 10, title: "The Psychology of Money", author: "Morgan Housel",
    category: "Bisnis & Ekonomi", subcategory: "Keuangan Pribadi",
    publisher: "Penerbit Baca", year: 2023, isbn: "978-602-6486-57-8", pages: 262,
    price: 95000, discountPrice: 80750, stock: 37, soldCount: 3890, addedDate: "2026-10-14",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "19 cerita pendek mengenai bagaimana perilaku psikologis, ego, dan kesabaran jauh lebih menentukan kesuksesan finansial daripada rumus matematika."
  },
  {
    id: 11, title: "Rich Dad Poor Dad", author: "Robert T. Kiyosaki",
    category: "Bisnis & Ekonomi", subcategory: "Investasi",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-602-03-3317-5", pages: 344,
    price: 78000, discountPrice: null, stock: 28, soldCount: 3310, addedDate: "2026-09-20",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Pelajaran klasik mengenai perbedaan aset dan liabilitas, cara uang bekerja untuk Anda, serta literasi keuangan yang jarang diajarkan di sekolah."
  },
  {
    id: 12, title: "Think and Grow Rich", author: "Napoleon Hill",
    category: "Bisnis & Ekonomi", subcategory: "Kewirausahaan",
    publisher: "Gramedia Pustaka Utama", year: 2024, isbn: "978-602-06-4410-3", pages: 368,
    price: 92000, discountPrice: 78200, stock: 21, soldCount: 1640, addedDate: "2026-11-24",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Hasil wawancara puluhan tokoh sukses abad ke-20 yang dirangkum menjadi 13 prinsip ketekunan, perencanaan terorganisir, dan keberhasilan bisnis."
  },
  {
    id: 43, title: "The Intelligent Investor", author: "Benjamin Graham",
    category: "Bisnis & Ekonomi", subcategory: "Investasi",
    publisher: "Penerbit Baca", year: 2023, isbn: "978-602-6486-99-8", pages: 640,
    price: 185000, discountPrice: 157250, stock: 18, soldCount: 2350, addedDate: "2026-10-11",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kitab klasik value investing karya mentor Warren Buffett tentang manajemen risiko, margin of safety, dan psikologi pasar saham."
  },
  {
    id: 44, title: "Zero to One", author: "Peter Thiel & Blake Masters",
    category: "Bisnis & Ekonomi", subcategory: "Kewirausahaan",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-03-1988-9", pages: 232,
    price: 98000, discountPrice: null, stock: 27, soldCount: 2180, addedDate: "2026-11-14",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Catatan kuliah startup legendaris mengenai cara menciptakan inovasi baru dari nol dan membangun bisnis teknologi yang bertahan lama."
  },
  {
    id: 76, title: "The Lean Startup", author: "Eric Ries",
    category: "Bisnis & Ekonomi", subcategory: "Kewirausahaan",
    publisher: "Bentang Pustaka", year: 2023, isbn: "978-602-291-440-2", pages: 344,
    price: 120000, discountPrice: null, stock: 24, soldCount: 1920, addedDate: "2026-10-18",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Metodologi membangun produk dengan siklus Build-Measure-Learn serta validasi pasar cepat menggunakan Minimum Viable Product."
  },
  {
    id: 77, title: "Start with Why", author: "Simon Sinek",
    category: "Bisnis & Ekonomi", subcategory: "Kewirausahaan",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-2141-8", pages: 272,
    price: 112000, discountPrice: 95200, stock: 29, soldCount: 2510, addedDate: "2026-11-02",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Konsep Golden Circle untuk menjelaskan bagaimana pemimpin dan merek besar menginspirasi loyalitas pelanggan melalui tujuan utama."
  },
  {
    id: 78, title: "Good to Great", author: "Jim Collins",
    category: "Bisnis & Ekonomi", subcategory: "Kewirausahaan",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-602-03-7712-4", pages: 360,
    price: 138000, discountPrice: null, stock: 15, soldCount: 1480, addedDate: "2026-09-24",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Riset lima tahun tentang faktor kepemimpinan level 5 dan budaya disiplin yang membuat perusahaan biasa melompat menjadi unggul."
  },
  {
    id: 79, title: "100 Wasiat Bisnis Bob Sadino", author: "Bob Sadino",
    category: "Bisnis & Ekonomi", subcategory: "Kewirausahaan",
    publisher: "Elex Media Komputindo", year: 2022, isbn: "978-602-02-8812-3", pages: 210,
    price: 72000, discountPrice: null, stock: 31, soldCount: 2290, addedDate: "2026-10-08",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan prinsip praktis berwirausaha ala Bob Sadino tentang keberanian memulai, mental pantang menyerah, dan melayani pelanggan."
  },
  {
    id: 80, title: "Smart Investing for Beginners", author: "Ellen May",
    category: "Bisnis & Ekonomi", subcategory: "Investasi",
    publisher: "Gramedia Pustaka Utama", year: 2024, isbn: "978-602-06-6044-8", pages: 248,
    price: 98000, discountPrice: null, stock: 26, soldCount: 1760, addedDate: "2026-11-25",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Panduan pemula memahami saham, reksa dana, obligasi, dan cara menyusun portofolio investasi jangka panjang di pasar modal Indonesia."
  },

  // =========================================================================
  // 5. KATEGORI: PENDIDIKAN & REFERENSI (10 BUKU)
  // =========================================================================
  {
    id: 13, title: "English Grammar in Use", author: "Raymond Murphy",
    category: "Pendidikan & Referensi", subcategory: "Bahasa & Tata Bahasa",
    publisher: "Erlangga", year: 2023, isbn: "978-110-8457-65-1", pages: 380,
    price: 165000, discountPrice: 148500, stock: 18, soldCount: 1920, addedDate: "2026-10-08",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Buku referensi tata bahasa Inggris paling tepercaya untuk pelajar menengah hingga mahasiswa dengan penjelasan ringkas dan latihan mandiri."
  },
  {
    id: 14, title: "Panduan Lengkap PUEBI & EYD V", author: "Tim Redaksi Gramedia",
    category: "Pendidikan & Referensi", subcategory: "Penulisan Akademik",
    publisher: "Grasindo", year: 2025, isbn: "978-602-05-2891-4", pages: 216,
    price: 68000, discountPrice: null, stock: 34, soldCount: 1120, addedDate: "2026-11-26",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Acuan praktis ejaan bahasa Indonesia yang disempurnakan edisi kelima untuk penyusunan skripsi, karya ilmiah, dan naskah profesional."
  },
  {
    id: 15, title: "Metode Penelitian Kuantitatif & Kualitatif", author: "Prof. Dr. Sugiyono",
    category: "Pendidikan & Referensi", subcategory: "Metodologi Riset",
    publisher: "Alfabeta", year: 2023, isbn: "978-602-289-533-6", pages: 436,
    price: 125000, discountPrice: null, stock: 26, soldCount: 2450, addedDate: "2026-10-02",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Panduan standar mahasiswa tingkat akhir dalam merancang penelitian kuantitatif, kualitatif, serta metode kombinasi (R&D)."
  },
  {
    id: 45, title: "Kamus Besar Bahasa Indonesia (KBBI) Edisi Kelima", author: "Badan Pengembangan dan Pembinaan Bahasa",
    category: "Pendidikan & Referensi", subcategory: "Bahasa & Tata Bahasa",
    publisher: "Balai Pustaka", year: 2023, isbn: "978-602-260-156-2", pages: 1450,
    price: 195000, discountPrice: 165750, stock: 12, soldCount: 1840, addedDate: "2026-10-06",
    image: "assets/books/kbbi-edisi-lima.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kamus resmi bahasa Indonesia terlengkap berisi lebih dari 110.000 lema untuk pelajar, mahasiswa, penulis, editor, dan pendidik."
  },
  {
    id: 46, title: "Teknik Penulisan Karya Ilmiah & Skripsi", author: "Prof. Dr. Lexy J. Moleong",
    category: "Pendidikan & Referensi", subcategory: "Penulisan Akademik",
    publisher: "Remaja Rosdakarya", year: 2024, isbn: "978-979-692-921-4", pages: 312,
    price: 88000, discountPrice: null, stock: 31, soldCount: 1590, addedDate: "2026-11-19",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Referensi langkah demi langkah menyusun proposal riset, tinjauan pustaka, sitasi akademik, hingga laporan akhir skripsi."
  },
  {
    id: 81, title: "Oxford Learner's Pocket Dictionary", author: "Oxford University Press",
    category: "Pendidikan & Referensi", subcategory: "Bahasa & Tata Bahasa",
    publisher: "Erlangga", year: 2023, isbn: "978-019-4398-72-5", pages: 528,
    price: 115000, discountPrice: null, stock: 25, soldCount: 1680, addedDate: "2026-10-13",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kamus saku bahasa Inggris praktis dengan pelafalan fonetik internasional, contoh kalimat, dan sinonim kata yang ringkas."
  },
  {
    id: 82, title: "Statistika untuk Penelitian", author: "Prof. Dr. Sugiyono",
    category: "Pendidikan & Referensi", subcategory: "Metodologi Riset",
    publisher: "Alfabeta", year: 2023, isbn: "978-602-289-410-0", pages: 390,
    price: 118000, discountPrice: null, stock: 22, soldCount: 1940, addedDate: "2026-10-17",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Pembahasan lengkap uji validitas, reliabilitas, korelasi, regresi, dan analisis varians untuk penelitian pendidikan dan sosial."
  },
  {
    id: 83, title: "Panduan TOEFL ITP & IELTS Lengkap", author: "Tim Eduka",
    category: "Pendidikan & Referensi", subcategory: "Bahasa & Tata Bahasa",
    publisher: "Grasindo", year: 2024, isbn: "978-602-05-3011-5", pages: 448,
    price: 135000, discountPrice: 114750, stock: 28, soldCount: 2210, addedDate: "2026-11-16",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Strategi menaklukkan Listening, Structure, Reading, dan Academic Writing dilengkapi paket simulasi soal beserta pembahasan."
  },
  {
    id: 84, title: "Logika Matematika & Penalaran Kritis", author: "Drs. Sukino",
    category: "Pendidikan & Referensi", subcategory: "Metodologi Riset",
    publisher: "Erlangga", year: 2023, isbn: "978-602-486-771-3", pages: 276,
    price: 96000, discountPrice: null, stock: 20, soldCount: 1150, addedDate: "2026-10-27",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Latihan terstruktur tabel kebenaran, silogisme, pembuktian induksi matematika, dan pemecahan masalah logis."
  },
  {
    id: 85, title: "Atlas Indonesia & Dunia Edisi Terbaru", author: "Tim Redaksi Gramedia",
    category: "Pendidikan & Referensi", subcategory: "Penulisan Akademik",
    publisher: "Grasindo", year: 2024, isbn: "978-602-05-2998-0", pages: 168,
    price: 125000, discountPrice: null, stock: 19, soldCount: 1380, addedDate: "2026-11-10",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Peta tematik 38 provinsi di Indonesia, batas wilayah geografis dunia, bendera negara, serta data demografi terkini."
  },

  // =========================================================================
  // 6. KATEGORI: AGAMA & SPIRITUALITAS (10 BUKU)
  // =========================================================================
  {
    id: 16, title: "La Tahzan: Jangan Bersedih", author: "Dr. Aidh Al-Qarni",
    category: "Agama & Spiritualitas", subcategory: "Motivasi Islami",
    publisher: "Qisthi Press", year: 2023, isbn: "978-979-3715-01-8", pages: 572,
    price: 118000, discountPrice: 99900, stock: 22, soldCount: 2780, addedDate: "2026-10-20",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kumpulan renungan spiritual yang mengajak pembaca melepas kegelisahan, menumbuhkan optimisme, dan berprasangka baik kepada Sang Pencipta."
  },
  {
    id: 17, title: "Seni Mengelola Hati & Syukur", author: "M. Quraish Shihab",
    category: "Agama & Spiritualitas", subcategory: "Refleksi Hati",
    publisher: "Lentera Hati", year: 2025, isbn: "978-602-7720-91-2", pages: 248,
    price: 89000, discountPrice: null, stock: 25, soldCount: 980, addedDate: "2026-11-28",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Uraian sejuk tentang menjaga kebersihan batin, keikhlasan beribadah, dan syukur dalam dinamika kehidupan modern."
  },
  {
    id: 18, title: "Tuhan Ada di Hatimu", author: "Husein Ja'far Al-Hadar",
    category: "Agama & Spiritualitas", subcategory: "Kajian Spiritual",
    publisher: "Noura Books", year: 2024, isbn: "978-623-242-151-6", pages: 232,
    price: 79000, discountPrice: 67150, stock: 40, soldCount: 2150, addedDate: "2026-11-10",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Pendekatan dialogis penuh cinta bagi generasi muda untuk memahami nilai toleransi, kemanusiaan, dan kedekatan spiritual."
  },
  {
    id: 47, title: "Sejarah Nabi Muhammad SAW (Ar-Rahiq Al-Makhtum)", author: "Syaikh Shafiyyurrahman Al-Mubarakfuri",
    category: "Agama & Spiritualitas", subcategory: "Kajian Spiritual",
    publisher: "Ummul Qura", year: 2023, isbn: "978-602-7637-04-7", pages: 864,
    price: 145000, discountPrice: 123250, stock: 20, soldCount: 2620, addedDate: "2026-10-25",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kitab sirah nabawiyah pemenang penghargaan internasional yang memaparkan perjalanan dakwah dan teladan akhlak Rasulullah SAW secara komprehensif."
  },
  {
    id: 48, title: "Hidup Tenang Tanpa Overthinking dalam Islam", author: "Ustadz Hanan Attaki",
    category: "Agama & Spiritualitas", subcategory: "Motivasi Islami",
    publisher: "QultumMedia", year: 2025, isbn: "978-979-017-512-9", pages: 210,
    price: 78000, discountPrice: null, stock: 35, soldCount: 1740, addedDate: "2026-11-30",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Renungan ringan mengenai seni berserah diri (tawakal), menyembuhkan luka batin, dan menjaga ketenangan pikiran di tengah kesibukan."
  },
  {
    id: 86, title: "Tafsir Al-Misbah Ringkas: Juz Amma", author: "M. Quraish Shihab",
    category: "Agama & Spiritualitas", subcategory: "Kajian Spiritual",
    publisher: "Lentera Hati", year: 2023, isbn: "978-602-7720-45-5", pages: 412,
    price: 130000, discountPrice: null, stock: 21, soldCount: 1460, addedDate: "2026-10-16",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Penjelasan makna, sebab turunnya ayat, dan pesan keserasian surat-surat pendek Juz 30 dalam bahasa yang mudah dipahami."
  },
  {
    id: 87, title: "Riyadhus Shalihin (Terjemahan Lengkap)", author: "Imam An-Nawawi",
    category: "Agama & Spiritualitas", subcategory: "Kajian Spiritual",
    publisher: "Ummul Qura", year: 2023, isbn: "978-602-7637-32-0", pages: 960,
    price: 165000, discountPrice: 140250, stock: 17, soldCount: 1990, addedDate: "2026-10-31",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Himpunan hadis shahih pilihan tentang adab, akhlak mulia, keikhlasan, dan amalan sehari-hari seorang Muslim."
  },
  {
    id: 88, title: "Pesan-Pesan Cinta Sang Bijak (Rumi)", author: "Jalaluddin Rumi",
    category: "Agama & Spiritualitas", subcategory: "Refleksi Hati",
    publisher: "Mizan", year: 2024, isbn: "978-602-441-612-6", pages: 236,
    price: 85000, discountPrice: null, stock: 27, soldCount: 1340, addedDate: "2026-11-12",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Untaian syair dan hikmah sufistik Jalaluddin Rumi tentang cinta Ilahi, kerendahan hati, dan kedamaian jiwa."
  },
  {
    id: 89, title: "Berani Berhijrah: Menata Hati di Era Modern", author: "Aldilla Dharma",
    category: "Agama & Spiritualitas", subcategory: "Motivasi Islami",
    publisher: "Wahyu Qolbu", year: 2023, isbn: "978-602-6358-44-8", pages: 208,
    price: 75000, discountPrice: null, stock: 31, soldCount: 1520, addedDate: "2026-10-04",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah inspiratif perjalanan memperbaiki diri secara bertahap dengan pendekatan santun dan relevan bagi anak muda."
  },
  {
    id: 90, title: "Fikih Sehari-Hari: Panduan Ibadah Praktis", author: "Syaikh Ahmad Sarwat",
    category: "Agama & Spiritualitas", subcategory: "Kajian Spiritual",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-00-5112-4", pages: 344,
    price: 110000, discountPrice: null, stock: 24, soldCount: 1210, addedDate: "2026-11-23",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Rujukan tanya-jawab fikih praktis seputar thaharah, shalat, zakat, puasa, serta muamalah harian."
  },

  // =========================================================================
  // 7. KATEGORI: SEJARAH & BIOGRAFI (10 BUKU)
  // =========================================================================
  {
    id: 19, title: "Sapiens: A Brief History of Humankind", author: "Yuval Noah Harari",
    category: "Sejarah & Biografi", subcategory: "Sejarah Dunia",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-602-424-416-3", pages: 525,
    price: 150000, discountPrice: 127500, stock: 30, soldCount: 3420, addedDate: "2026-10-12",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Perjalanan epik spesies Homo sapiens dari era pemburu-pengumpul, revolusi pertanian, hingga era teknologi dan kecerdasan buatan."
  },
  {
    id: 20, title: "Habibie & Ainun", author: "Bacharuddin Jusuf Habibie",
    category: "Sejarah & Biografi", subcategory: "Biografi Tokoh",
    publisher: "THC Mandiri", year: 2022, isbn: "978-979-1255-13-4", pages: 325,
    price: 110000, discountPrice: null, stock: 16, soldCount: 2040, addedDate: "2026-09-18",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Memoar penuh ketulusan mengenai kesetiaan cinta, pengabdian ilmu pengetahuan, dan perjalanan hidup Presiden RI ke-3 bersama Ibu Ainun."
  },
  {
    id: 21, title: "The Secret History of the World", author: "Jonathan Black",
    category: "Sejarah & Biografi", subcategory: "Sejarah Pemikiran",
    publisher: "Pustaka Alvabet", year: 2024, isbn: "978-602-6577-27-6", pages: 636,
    price: 168000, discountPrice: null, stock: 15, soldCount: 1510, addedDate: "2026-11-20",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Ulasan alternatif tentang mitologi, filsafat kuno, dan peristiwa sejarah penting dari sudut pandang tradisi esoterik."
  },
  {
    id: 49, title: "Soekarno: Biografi Singkat 1901Ã¢â‚¬â€œ1970", author: "Taufik Adi Susilo",
    category: "Sejarah & Biografi", subcategory: "Biografi Tokoh",
    publisher: "Garasi", year: 2023, isbn: "978-979-25-4499-2", pages: 224,
    price: 82000, discountPrice: 69700, stock: 27, soldCount: 1620, addedDate: "2026-10-30",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Potret perjalanan hidup Proklamator Kemerdekaan RI dari masa muda di Surabaya, pengasingan di Ende, hingga pidato bersejarah di panggung dunia."
  },
  {
    id: 50, title: "Sejarah Nusantara yang Disembunyikan", author: "Fatimah Purwoko",
    category: "Sejarah & Biografi", subcategory: "Sejarah Nusantara",
    publisher: "Anak Hebat Indonesia", year: 2024, isbn: "978-623-244-882-7", pages: 340,
    price: 96000, discountPrice: null, stock: 24, soldCount: 1410, addedDate: "2026-11-23",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Mengulas jaringan maritim kerajaan kuno, jalur rempah Nusantara, serta arsip sejarah yang jarang tersentuh buku teks."
  },
  {
    id: 91, title: "Catatan Seorang Demonstran", author: "Soe Hok Gie",
    category: "Sejarah & Biografi", subcategory: "Biografi Tokoh",
    publisher: "LP3ES", year: 2023, isbn: "978-979-3330-35-8", pages: 384,
    price: 98000, discountPrice: null, stock: 23, soldCount: 2280, addedDate: "2026-10-14",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Buku harian asli Soe Hok Gie yang merekam idealisme mahasiswa, kritik sosial, dan cinta pada alam Indonesia."
  },
  {
    id: 92, title: "Guns, Germs, and Steel", author: "Jared Diamond",
    category: "Sejarah & Biografi", subcategory: "Sejarah Dunia",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-602-424-712-6", pages: 580,
    price: 158000, discountPrice: 134300, stock: 19, soldCount: 1950, addedDate: "2026-11-01",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Analisis pemenang Pulitzer mengenai mengapa kondisi geografis dan ekologi menentukan nasib kemajuan peradaban manusia."
  },
  {
    id: 93, title: "Mohammad Hatta: Memoir", author: "Mohammad Hatta",
    category: "Sejarah & Biografi", subcategory: "Biografi Tokoh",
    publisher: "Penerbit Buku Kompas", year: 2022, isbn: "978-979-709-595-6", pages: 612,
    price: 145000, discountPrice: null, stock: 14, soldCount: 1310, addedDate: "2026-09-22",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Otobiografi lengkap Wakil Presiden pertama RI mengenai masa studi di Belanda, perjuangan diplomasi, dan gagasan koperasi."
  },
  {
    id: 94, title: "Homo Deus: A Brief History of Tomorrow", author: "Yuval Noah Harari",
    category: "Sejarah & Biografi", subcategory: "Sejarah Dunia",
    publisher: "Kepustakaan Populer Gramedia", year: 2024, isbn: "978-602-424-888-8", pages: 484,
    price: 155000, discountPrice: null, stock: 22, soldCount: 2430, addedDate: "2026-11-18",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Kelanjutan buku Sapiens yang mengeksplorasi agenda manusia abad ke-21 mengejar keabadian, kebahagiaan, dan algoritma dataisme."
  },
  {
    id: 95, title: "Sejarah Indonesia Modern 1200Ã¢â‚¬â€œ2008", author: "M.C. Ricklefs",
    category: "Sejarah & Biografi", subcategory: "Sejarah Nusantara",
    publisher: "Serambi", year: 2023, isbn: "978-979-024-115-2", pages: 864,
    price: 175000, discountPrice: null, stock: 12, soldCount: 1180, addedDate: "2026-10-03",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Referensi akademis terkemuka mengenai transformasi Nusantara dari masa kesultanan Islam, era kolonial, hingga reformasi."
  },

  // =========================================================================
  // 8. KATEGORI: KOMIK & MANGA (10 BUKU)
  // =========================================================================
  {
    id: 22, title: "One Piece Vol. 105", author: "Eiichiro Oda",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-00-5190-2", pages: 208,
    price: 45000, discountPrice: null, stock: 60, soldCount: 3980, addedDate: "2026-11-27",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Luffy resmi menyandang gelar Kaisar Laut dan petualangan kru Topi Jerami berlanjut menuju Pulau Masa Depan Egghead."
  },
  {
    id: 23, title: "Demon Slayer: Kimetsu no Yaiba Vol. 1", author: "Koyoharu Gotouge",
    category: "Komik & Manga", subcategory: "Action Fantasy",
    publisher: "Elex Media Komputindo", year: 2023, isbn: "978-623-00-1719-8", pages: 192,
    price: 45000, discountPrice: 38250, stock: 48, soldCount: 3250, addedDate: "2026-10-09",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Awal perjalanan Tanjiro Kamado memburu iblis demi mengembalikan adiknya Nezuko menjadi manusia seutuhnya."
  },
  {
    id: 24, title: "Spy x Family Vol. 12", author: "Tatsuya Endo",
    category: "Komik & Manga", subcategory: "Komedi & Keluarga",
    publisher: "Elex Media Komputindo", year: 2025, isbn: "978-623-00-5440-8", pages: 200,
    price: 48000, discountPrice: null, stock: 42, soldCount: 2410, addedDate: "2026-11-29",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Keseruan keluarga palsu ForgerÃ¢â‚¬â€agen rahasia Twilight, pembunuh bayaran Yor, dan si telepat AnyaÃ¢â‚¬â€dalam misi terbaru."
  },
  {
    id: 51, title: "Jujutsu Kaisen Vol. 20", author: "Gege Akutami",
    category: "Komik & Manga", subcategory: "Action Fantasy",
    publisher: "Elex Media Komputindo", year: 2025, isbn: "978-623-00-5612-9", pages: 192,
    price: 48000, discountPrice: null, stock: 55, soldCount: 3180, addedDate: "2026-11-29",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Pertarungan sengit di Koloni Sendai dalam Culling Game antara Yuta Okkotsu melawan para penyihir jujutsu kuno."
  },
  {
    id: 52, title: "Detektif Conan Vol. 103", author: "Gosho Aoyama",
    category: "Komik & Manga", subcategory: "Misteri & Detektif",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-00-5318-0", pages: 188,
    price: 45000, discountPrice: 38250, stock: 42, soldCount: 2590, addedDate: "2026-11-06",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kasus penculikan rumit dan petunjuk baru mengenai identitas anggota Organisasi Hitam yang mulai terkuak."
  },
  {
    id: 96, title: "Naruto Vol. 72 (Edisi Tamat)", author: "Masashi Kishimoto",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2023, isbn: "978-602-02-9012-6", pages: 204,
    price: 45000, discountPrice: null, stock: 36, soldCount: 2940, addedDate: "2026-10-11",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Volume penutup pertarungan ikonik Naruto Uzumaki dan Sasuke Uchiha sekaligus terwujudnya impian menjadi Hokage."
  },
  {
    id: 97, title: "Attack on Titan Vol. 34", author: "Hajime Isayama",
    category: "Komik & Manga", subcategory: "Action Fantasy",
    publisher: "Level Comics", year: 2023, isbn: "978-623-00-3580-7", pages: 248,
    price: 52000, discountPrice: null, stock: 31, soldCount: 2770, addedDate: "2026-10-19",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Konklusi epik pertempuran terakhir Survey Corps menghentikan Rumbling dan menentukan nasib umat manusia."
  },
  {
    id: 98, title: "Haikyu!! Vol. 45", author: "Haruichi Furudate",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "m&c!", year: 2024, isbn: "978-623-03-0911-4", pages: 208,
    price: 48000, discountPrice: null, stock: 34, soldCount: 2110, addedDate: "2026-11-12",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Puncak duel penuh sportivitas antara Hinata Shoyo dan Kageyama Tobio di panggung liga voli profesional."
  },
  {
    id: 99, title: "Doraemon Petualangan: Negeri Awan", author: "Fujiko F. Fujio",
    category: "Komik & Manga", subcategory: "Komedi & Keluarga",
    publisher: "Elex Media Komputindo", year: 2023, isbn: "978-602-04-8123-4", pages: 192,
    price: 45000, discountPrice: 38250, stock: 40, soldCount: 1980, addedDate: "2026-10-23",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Petualangan Nobita dan Doraemon membangun kerajaan di atas awan yang membawa pesan pelestarian lingkungan alam."
  },
  {
    id: 100, title: "Si Juki: Lika-Liku Anak Kos", author: "Faza Meonk",
    category: "Komik & Manga", subcategory: "Komedi & Keluarga",
    publisher: "Bukune", year: 2024, isbn: "978-602-220-340-7", pages: 144,
    price: 65000, discountPrice: null, stock: 28, soldCount: 1750, addedDate: "2026-11-15",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Komik strip lokal penuh kelucuan satir tentang keseharian mahasiswa perantau di akhir bulan."
  },

  // =========================================================================
  // 9. KATEGORI: BUKU ANAK (10 BUKU)
  // =========================================================================
  {
    id: 25, title: "Kumpulan Dongeng & Fabel Nusantara", author: "Dian Kristiani",
    category: "Buku Anak", subcategory: "Dongeng & Fabel",
    publisher: "Bhuana Ilmu Populer", year: 2024, isbn: "978-623-04-0812-3", pages: 128,
    price: 75000, discountPrice: 63750, stock: 33, soldCount: 1490, addedDate: "2026-10-28",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Cerita pengantar tidur penuh ilustrasi warna-warni yang mengajarkan kejujuran, kerja sama, dan kasih sayang kepada anak-anak."
  },
  {
    id: 26, title: "Ensiklopedia Cilik: Eksplorasi Alam & Antariksa", author: "Tim Redaksi BIP",
    category: "Buku Anak", subcategory: "Ensiklopedia Cilik",
    publisher: "Bhuana Ilmu Populer", year: 2025, isbn: "978-623-04-1204-5", pages: 160,
    price: 115000, discountPrice: null, stock: 24, soldCount: 890, addedDate: "2026-11-25",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Mengenal tata surya, gunung berapi, lautan, serta keunikan satwa dunia melalui infografis ramah anak."
  },
  {
    id: 27, title: "Petualangan Si Kancil yang Cerdik", author: "Rini Nurul Badariah",
    category: "Buku Anak", subcategory: "Cerita Rakyat",
    publisher: "Grasindo", year: 2023, isbn: "978-602-05-2441-1", pages: 96,
    price: 55000, discountPrice: null, stock: 39, soldCount: 1320, addedDate: "2026-10-03",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah klasik Si Kancil dengan ilustrasi modern yang melatih anak berpikir cerdik dalam menyelesaikan masalah."
  },
  {
    id: 53, title: "Seri Aktivitas Sains Anak: Eksperimen Seru di Rumah", author: "Tim Redaksi BIP",
    category: "Buku Anak", subcategory: "Aktivitas & Edukasi",
    publisher: "Bhuana Ilmu Populer", year: 2025, isbn: "978-623-04-1522-0", pages: 112,
    price: 68000, discountPrice: null, stock: 29, soldCount: 1180, addedDate: "2026-11-26",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "30 proyek sains aman untuk anak usia 6-12 tahun menggunakan bahan dapur untuk melatih rasa ingin tahu STEM."
  },
  {
    id: 54, title: "Cerita Rakyat 34 Provinsi Nusantara", author: "Kak Riri",
    category: "Buku Anak", subcategory: "Cerita Rakyat",
    publisher: "Bhuana Ilmu Populer", year: 2024, isbn: "978-623-04-0944-1", pages: 176,
    price: 95000, discountPrice: 80750, stock: 26, soldCount: 1640, addedDate: "2026-11-02",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kumpulan kisah legendaris dari Aceh hingga Papua lengkap dengan pesan moral dan ilustrasi penuh warna."
  },
  {
    id: 101, title: "Matahari Kecil: Cerita Kebaikan Sehari-Hari", author: "Watiek Ideo",
    category: "Buku Anak", subcategory: "Dongeng & Fabel",
    publisher: "Bhuana Ilmu Populer", year: 2024, isbn: "978-623-04-1310-3", pages: 84,
    price: 72000, discountPrice: null, stock: 31, soldCount: 1090, addedDate: "2026-11-08",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Cerita bergambar hangat yang mengajarkan anak-anak kebiasaan berterima kasih, meminta maaf, dan berbagi."
  },
  {
    id: 102, title: "Ensiklopedia Hewan Laut & Dinosaurus", author: "Tim BIP",
    category: "Buku Anak", subcategory: "Ensiklopedia Cilik",
    publisher: "Bhuana Ilmu Populer", year: 2024, isbn: "978-623-04-1180-2", pages: 152,
    price: 125000, discountPrice: 106250, stock: 22, soldCount: 1410, addedDate: "2026-11-11",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Fakta menakjubkan tentang kehidupan bawah laut dan zaman prasejarah dengan ilustrasi besar beresolusi tinggi."
  },
  {
    id: 103, title: "Komik KKPK: Sahabat Terbaik", author: "Dar! Mizan Kids",
    category: "Buku Anak", subcategory: "Aktivitas & Edukasi",
    publisher: "Mizan", year: 2023, isbn: "978-602-420-881-3", pages: 104,
    price: 49000, discountPrice: null, stock: 38, soldCount: 1580, addedDate: "2026-10-20",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan cerita komik karya penulis cilik tentang persahabatan di sekolah yang seru dan menginspirasi minat baca."
  },
  {
    id: 104, title: "Buku Aktivitas Mewarnai & Berhitung Anak", author: "Kak Nia",
    category: "Buku Anak", subcategory: "Aktivitas & Edukasi",
    publisher: "Grasindo", year: 2024, isbn: "978-602-05-3112-9", pages: 64,
    price: 42000, discountPrice: null, stock: 45, soldCount: 1720, addedDate: "2026-11-14",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Melatih motorik halus, pengenalan angka, dan kreativitas warna untuk anak usia prasekolah hingga TK."
  },
  {
    id: 105, title: "Kisah 25 Nabi & Rasul untuk Anak Bergambar", author: "Tim Pustaka Anak",
    category: "Buku Anak", subcategory: "Cerita Rakyat",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-00-5018-9", pages: 196,
    price: 110000, discountPrice: null, stock: 26, soldCount: 1860, addedDate: "2026-11-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah keteladanan 25 Nabi dan Rasul yang disajikan dengan bahasa lembut dan ilustrasi ramah anak."
  },

  // =========================================================================
  // 10. KATEGORI: SAINS & TEKNOLOGI (10 BUKU)
  // =========================================================================
  {
    id: 28, title: "Cosmos", author: "Carl Sagan",
    category: "Sains & Teknologi", subcategory: "Astronomi & Fisika",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-602-424-224-4", pages: 430,
    price: 140000, discountPrice: 119000, stock: 20, soldCount: 1870, addedDate: "2026-10-16",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Karya klasik sains populer yang membawa pembaca menelusuri evolusi galaksi, sejarah astronomi, dan keajaiban alam semesta."
  },
  {
    id: 29, title: "Dasar Logika Pemrograman & AI Modern", author: "Abdul Kadir",
    category: "Sains & Teknologi", subcategory: "Pemrograman & AI",
    publisher: "Elex Media Komputindo", year: 2026, isbn: "978-623-00-5901-8", pages: 312,
    price: 118000, discountPrice: null, stock: 24, soldCount: 410, addedDate: "2026-12-01",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Panduan terstruktur mempelajari algoritma, struktur data Python, dan konsep dasar kecerdasan buatan untuk pemula hingga mahasiswa IT."
  },
  {
    id: 30, title: "A Brief History of Time", author: "Stephen Hawking",
    category: "Sains & Teknologi", subcategory: "Astronomi & Fisika",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-602-06-1888-3", pages: 256,
    price: 105000, discountPrice: null, stock: 23, soldCount: 2110, addedDate: "2026-09-29",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Penjelasan memikat mengenai Big Bang, lubang hitam, teori relativitas, dan hakikat ruang-waktu tanpa rumus rumit."
  },
  {
    id: 55, title: "Clean Code: A Handbook of Agile Software Craftsmanship", author: "Robert C. Martin",
    category: "Sains & Teknologi", subcategory: "Pemrograman & AI",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-00-4810-5", pages: 464,
    price: 155000, discountPrice: 131750, stock: 19, soldCount: 2290, addedDate: "2026-11-11",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Prinsip penulisan kode bersih, penamaan fungsi yang bermakna, refactoring, serta praktik terbaik rekayasa perangkat lunak modern."
  },
  {
    id: 56, title: "The Selfish Gene", author: "Richard Dawkins",
    category: "Sains & Teknologi", subcategory: "Sains Populer",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-602-481-412-0", pages: 488,
    price: 135000, discountPrice: null, stock: 17, soldCount: 1470, addedDate: "2026-10-17",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Karya sains populer revolusioner yang menjelaskan evolusi biologis dan perilaku makhluk hidup dari sudut pandang gen."
  },
  {
    id: 106, title: "Astrophysics for People in a Hurry", author: "Neil deGrasse Tyson",
    category: "Sains & Teknologi", subcategory: "Astronomi & Fisika",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-3019-9", pages: 210,
    price: 88000, discountPrice: null, stock: 28, soldCount: 1940, addedDate: "2026-10-25",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Ringkasan padat namun puitis mengenai materi gelap, hukum gravitasi, dan asal-usul unsur kimia di alam semesta."
  },
  {
    id: 107, title: "Algoritma & Struktur Data Modern", author: "Rinaldi Munir",
    category: "Sains & Teknologi", subcategory: "Pemrograman & AI",
    publisher: "Informatika", year: 2024, isbn: "978-623-7131-82-3", pages: 492,
    price: 132000, discountPrice: null, stock: 24, soldCount: 1620, addedDate: "2026-11-17",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Referensi mahasiswa teknik informatika membahas kompleksitas algoritma, tree, graph, dan pemrograman dinamis."
  },
  {
    id: 108, title: "AI Superpowers: Masa Depan Kecerdasan Buatan", author: "Kai-Fu Lee",
    category: "Sains & Teknologi", subcategory: "Pemrograman & AI",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-602-481-319-2", pages: 298,
    price: 128000, discountPrice: 108800, stock: 21, soldCount: 1890, addedDate: "2026-11-03",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Analisis perkembangan industri kecerdasan buatan global dan bagaimana manusia dapat bersinergi dengan otomasi."
  },
  {
    id: 109, title: "The Design of Everyday Things", author: "Don Norman",
    category: "Sains & Teknologi", subcategory: "Sains Populer",
    publisher: "Gramedia Pustaka Utama", year: 2024, isbn: "978-602-06-5780-6", pages: 368,
    price: 145000, discountPrice: null, stock: 18, soldCount: 2040, addedDate: "2026-11-22",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Buku rujukan utama UI/UX designer dan engineer tentang psikologi desain, affordance, dan interaksi manusia-mesin."
  },
  {
    id: 110, title: "Fisika Kuantum untuk Pemula", author: "Prof. Yohanes Surya",
    category: "Sains & Teknologi", subcategory: "Astronomi & Fisika",
    publisher: "Kandel", year: 2023, isbn: "978-602-1812-40-2", pages: 232,
    price: 98000, discountPrice: null, stock: 22, soldCount: 1350, addedDate: "2026-10-12",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Pengenalan konsep partikel kuantum, dualitas gelombang, dan fenomena fisika modern dengan analogi sederhana."
  },

  // =========================================================================
  // 11. KATEGORI: SENI & KREATIVITAS (10 BUKU)
  // =========================================================================
  {
    id: 31, title: "Steal Like an Artist", author: "Austin Kleon",
    category: "Seni & Kreativitas", subcategory: "Kreativitas Berkarya",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-602-481-118-1", pages: 160,
    price: 79000, discountPrice: 67150, stock: 36, soldCount: 2290, addedDate: "2026-10-24",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "10 prinsip sederhana untuk membuka keran kreativitas, mengumpulkan inspirasi secara jujur, dan menghasilkan karya orisinal di era digital."
  },
  {
    id: 32, title: "Prinsip Tipografi & Desain Editorial", author: "Surianto Rustan",
    category: "Seni & Kreativitas", subcategory: "Desain Grafis",
    publisher: "Gramedia Pustaka Utama", year: 2024, isbn: "978-979-22-4152-5", pages: 196,
    price: 138000, discountPrice: null, stock: 17, soldCount: 1210, addedDate: "2026-11-16",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Referensi wajib desainer grafis Indonesia mengenai anatomi huruf, hirarki visual, grid majalah, dan tata letak editorial."
  },
  {
    id: 33, title: "Panduan Sketsa & Ilustrasi Cat Air", author: "Nadia Rahmawati",
    category: "Seni & Kreativitas", subcategory: "Ilustrasi",
    publisher: "Grasindo", year: 2026, isbn: "978-602-05-3210-2", pages: 172,
    price: 96000, discountPrice: null, stock: 24, soldCount: 285, addedDate: "2026-12-01",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Teknik dasar mencampur warna, melukis botani, dan membuat sketsa perjalanan menggunakan cat air untuk pemula."
  },
  {
    id: 57, title: "Show Your Work!", author: "Austin Kleon",
    category: "Seni & Kreativitas", subcategory: "Kreativitas Berkarya",
    publisher: "Kepustakaan Populer Gramedia", year: 2024, isbn: "978-602-481-208-9", pages: 215,
    price: 79000, discountPrice: 67150, stock: 34, soldCount: 2150, addedDate: "2026-11-17",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "10 cara membagikan proses kreatif kepada audiens agar karya seni, tulisan, atau proyek digital Anda mudah ditemukan orang lain."
  },
  {
    id: 58, title: "Dasar-Dasar Fotografi Digital & Komposisi", author: "Arbain Rambey",
    category: "Seni & Kreativitas", subcategory: "Fotografi",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-602-481-590-5", pages: 204,
    price: 120000, discountPrice: null, stock: 21, soldCount: 1120, addedDate: "2026-10-21",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Panduan praktis memahami segitiga eksposur, pencahayaan alami, dan komposisi visual bagi fotografer pemula hingga menengah."
  },
  {
    id: 111, title: "Keep Going", author: "Austin Kleon",
    category: "Seni & Kreativitas", subcategory: "Kreativitas Berkarya",
    publisher: "Kepustakaan Populer Gramedia", year: 2024, isbn: "978-602-481-405-2", pages: 224,
    price: 79000, discountPrice: null, stock: 29, soldCount: 1640, addedDate: "2026-11-13",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Cara menjaga konsistensi berkarya, merawat kesehatan mental kreator, dan tetap terinspirasi di masa penuh tekanan."
  },
  {
    id: 112, title: "Layout: Dasar & Penerapannya", author: "Surianto Rustan",
    category: "Seni & Kreativitas", subcategory: "Desain Grafis",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-979-22-4151-8", pages: 164,
    price: 142000, discountPrice: null, stock: 16, soldCount: 1380, addedDate: "2026-10-07",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Buku teks desain komunikasi visual mengenai proporsi, grid system, keseimbangan halaman, dan desain antarmuka cetak maupun web."
  },
  {
    id: 113, title: "Seni Menulis Fiksi yang Memikat", author: "Asma Nadia",
    category: "Seni & Kreativitas", subcategory: "Kreativitas Berkarya",
    publisher: "Gramedia Pustaka Utama", year: 2024, isbn: "978-602-06-5119-4", pages: 230,
    price: 86000, discountPrice: null, stock: 25, soldCount: 1290, addedDate: "2026-11-19",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Teknik membangun karakter hidup, merancang konflik cerita, dan menembus penerbit mayor di Indonesia."
  },
  {
    id: 114, title: "Color and Light: A Guide for the Realist Painter", author: "James Gurney",
    category: "Seni & Kreativitas", subcategory: "Ilustrasi",
    publisher: "Grasindo", year: 2024, isbn: "978-602-05-3099-3", pages: 224,
    price: 155000, discountPrice: 131750, stock: 18, soldCount: 1510, addedDate: "2026-11-04",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Penjelasan ilmiah dan artistik tentang perilaku cahaya, bayangan, serta harmoni warna untuk ilustrator dan pelukis digital."
  },
  {
    id: 115, title: "Belajar Kaligrafi & Hand Lettering", author: "Dika Pratama",
    category: "Seni & Kreativitas", subcategory: "Ilustrasi",
    publisher: "Bhuana Ilmu Populer", year: 2024, isbn: "978-623-04-1411-7", pages: 136,
    price: 92000, discountPrice: null, stock: 27, soldCount: 1040, addedDate: "2026-11-21",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Latihan goresan brush pen, komposisi huruf dekoratif, dan proyek pembuatan kartu ucapan buatan tangan."
  },

  // =========================================================================
  // 12. KATEGORI: POLITIK & SOSIAL (10 BUKU)
  // =========================================================================
  {
    id: 34, title: "Madilog: Materialisme, Dialektika, dan Logika", author: "Tan Malaka",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Penerbit Narasi", year: 2023, isbn: "978-979-168-421-7", pages: 560,
    price: 112000, discountPrice: null, stock: 21, soldCount: 1740, addedDate: "2026-10-15",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Karya pemikiran klasik pendiri bangsa Tan Malaka yang mengajak masyarakat berpikir rasional, ilmiah, dan terbebas dari takhayul."
  },
  {
    id: 35, title: "Why Nations Fail", author: "Daron Acemoglu & James A. Robinson",
    category: "Politik & Sosial", subcategory: "Ekonomi Politik",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-602-04-3987-7", pages: 618,
    price: 165000, discountPrice: 140250, stock: 14, soldCount: 1690, addedDate: "2026-11-05",
    image: "assets/books/why-nations-fail.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Analisis peraih Nobel Ekonomi tentang mengapa institusi politik dan ekonomi inklusif menjadi penentu utama kemakmuran suatu bangsa."
  },
  {
    id: 36, title: "Buku (untuk) Orang Bingung", author: "Anies Rasyid Baswedan",
    category: "Politik & Sosial", subcategory: "Refleksi Kebangsaan",
    publisher: "Penerbit Mizan", year: 2026, isbn: "978-602-441-998-1", pages: 280,
    price: 159000, discountPrice: 127200, stock: 24, soldCount: 1950, addedDate: "2026-12-02",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Buku reflektif yang mengajak pembaca menata arah berpikir, memahami kompleksitas sosial, dan merawat optimisme membangun Indonesia."
  },
  {
    id: 59, title: "21 Lessons for the 21st Century", author: "Yuval Noah Harari",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Pustaka Alvabet", year: 2024, isbn: "978-602-6577-49-8", pages: 448,
    price: 145000, discountPrice: 123250, stock: 23, soldCount: 2080, addedDate: "2026-11-09",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Refleksi mendalam mengenai tantangan abad ke-21 mulai dari disrupsi AI, krisis iklim, disinformasi, hingga masa depan demokrasi."
  },
  {
    id: 60, title: "Demokrasi dan Krisis Kebijakan Publik", author: "Prof. Miriam Budiardjo",
    category: "Politik & Sosial", subcategory: "Ekonomi Politik",
    publisher: "Gramedia Pustaka Utama", year: 2026, isbn: "978-602-06-6102-5", pages: 310,
    price: 118000, discountPrice: null, stock: 24, soldCount: 520, addedDate: "2026-12-02",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Edisi revisi pemikiran ilmu politik Indonesia mengenai tata kelola parlemen, partisipasi warga, dan tantangan kebijakan publik modern."
  },
  {
    id: 116, title: "Animal Farm", author: "George Orwell",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Bentang Pustaka", year: 2023, isbn: "978-602-291-280-4", pages: 148,
    price: 69000, discountPrice: null, stock: 34, soldCount: 2840, addedDate: "2026-10-18",
    image: "assets/books/animal-farm.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Alegori politik klasik tentang revolusi hewan peternakan yang menyoroti bahaya pengkhianatan kekuasaan dan propaganda."
  },
  {
    id: 117, title: "1984", author: "George Orwell",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-4118-8", pages: 384,
    price: 98000, discountPrice: 83300, stock: 26, soldCount: 2610, addedDate: "2026-10-29",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Novel distopia legendaris tentang pengawasan totaliter Big Brother, manipulasi bahasa, dan perlawanan kebebasan berpikir."
  },
  {
    id: 118, title: "Republik (Politeia)", author: "Plato",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Penerbit Narasi", year: 2023, isbn: "978-602-5792-11-3", pages: 480,
    price: 115000, discountPrice: null, stock: 19, soldCount: 1540, addedDate: "2026-10-06",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Dialog filsafat paling berpengaruh karya Plato mengenai hakikat keadilan, pendidikan warga, dan bentuk negara ideal."
  },
  {
    id: 119, title: "Sosiologi Perubahan Sosial", author: "Prof. Soerjono Soekanto",
    category: "Politik & Sosial", subcategory: "Ekonomi Politik",
    publisher: "Rajawali Pers", year: 2024, isbn: "978-979-769-881-2", pages: 356,
    price: 108000, discountPrice: null, stock: 24, soldCount: 1410, addedDate: "2026-11-15",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Buku ajar sosiologi Indonesia mengenai dinamika masyarakat, modernisasi, stratifikasi sosial, dan dampak teknologi komunikasi."
  },
  {
    id: 120, title: "Masa Depan Kota & Transportasi Publik Indonesia", author: "Tim Riset Perkotaan",
    category: "Politik & Sosial", subcategory: "Refleksi Kebangsaan",
    publisher: "Penerbit Buku Kompas", year: 2026, isbn: "978-623-346-912-8", pages: 296,
    price: 125000, discountPrice: null, stock: 24, soldCount: 380, addedDate: "2026-12-02",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Kajian kebijakan tata kota berkelanjutan, integrasi transportasi publik massal, dan ruang publik inklusif di kota besar Indonesia."
  },

  // =========================================================================
  // EKSPANSI KOLEKSI LANJUTAN (ID 121-264 | TOTAL 22 BUKU PER KATEGORI = 264)
  // =========================================================================

  // --- Tambahan 12 Buku: Fiksi & Sastra ---
  {
    id: 121, title: "Anak Semua Bangsa", author: "Pramoedya Ananta Toer",
    category: "Fiksi & Sastra", subcategory: "Klasik Nusantara",
    publisher: "Lentera Dipantara", year: 2022, isbn: "978-979-97312-4-1", pages: 539,
    price: 145000, discountPrice: null, stock: 20, soldCount: 1920, addedDate: "2026-10-12",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Bagian kedua Tetralogi Buru yang mengisahkan kesadaran Minke tentang nasib bangsanya dan perlawanan melalui tulisan."
  },
  {
    id: 122, title: "Jejak Langkah", author: "Pramoedya Ananta Toer",
    category: "Fiksi & Sastra", subcategory: "Klasik Nusantara",
    publisher: "Lentera Dipantara", year: 2022, isbn: "978-979-97312-5-8", pages: 722,
    price: 150000, discountPrice: null, stock: 18, soldCount: 1740, addedDate: "2026-10-13",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Perjalanan Minke mendirikan organisasi modern dan surat kabar pribumi pertama di awal abad ke-20."
  },
  {
    id: 123, title: "Rumah Kaca", author: "Pramoedya Ananta Toer",
    category: "Fiksi & Sastra", subcategory: "Klasik Nusantara",
    publisher: "Lentera Dipantara", year: 2022, isbn: "978-979-97312-6-5", pages: 645,
    price: 148000, discountPrice: null, stock: 17, soldCount: 1680, addedDate: "2026-10-14",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Penutup Tetralogi Buru dari sudut pandang Pangemanann yang memantau pergerakan tokoh-tokoh kebangkitan nasional."
  },
  {
    id: 124, title: "Burung-Burung Manyar", author: "Y.B. Mangunwijaya",
    category: "Fiksi & Sastra", subcategory: "Sastra Indonesia",
    publisher: "Penerbit Buku Kompas", year: 2023, isbn: "978-979-709-999-2", pages: 418,
    price: 115000, discountPrice: null, stock: 23, soldCount: 1490, addedDate: "2026-10-20",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Roman klasik tentang cinta Larasati dan Teto di tengah gejolak perang kemerdekaan Indonesia."
  },
  {
    id: 125, title: "O", author: "Eka Kurniawan",
    category: "Fiksi & Sastra", subcategory: "Sastra Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-03-2601-6", pages: 484,
    price: 125000, discountPrice: 106250, stock: 25, soldCount: 1840, addedDate: "2026-11-02",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kisah satir penuh imajinasi tentang seekor monyet bernama O yang berusaha menjadi manusia demi cintanya."
  },
  {
    id: 126, title: "Seperti Dendam, Rindu Harus Dibayar Tuntas", author: "Eka Kurniawan",
    category: "Fiksi & Sastra", subcategory: "Sastra Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-03-0488-5", pages: 244,
    price: 98000, discountPrice: null, stock: 28, soldCount: 2010, addedDate: "2026-11-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah Ajo Kawir dan petarung tangguh Iteung dalam balutan budaya pop dekade 1980-an."
  },
  {
    id: 127, title: "Aroma Karsa", author: "Dee Lestari",
    category: "Fiksi & Sastra", subcategory: "Sastra Indonesia",
    publisher: "Bentang Pustaka", year: 2023, isbn: "978-602-291-481-5", pages: 724,
    price: 138000, discountPrice: null, stock: 24, soldCount: 2420, addedDate: "2026-11-10",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Pencarian bunga mistis Puspa Karsa yang menggabungkan dunia wewangian, sejarah Majapahit, dan misteri."
  },
  {
    id: 128, title: "Pasung Jiwa", author: "Okky Madasari",
    category: "Fiksi & Sastra", subcategory: "Sastra Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-979-22-9604-4", pages: 328,
    price: 108000, discountPrice: null, stock: 19, soldCount: 1320, addedDate: "2026-10-16",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Refleksi kebebasan individu dari belenggu norma kaku dalam kisah Sasana dan Cak Jaka."
  },
  {
    id: 129, title: "Para Priyayi", author: "Umar Kayam",
    category: "Fiksi & Sastra", subcategory: "Klasik Nusantara",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-979-444-112-1", pages: 312,
    price: 112000, discountPrice: null, stock: 16, soldCount: 1180, addedDate: "2026-09-29",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah keluarga Sastrodarsono yang merekam perubahan sosial masyarakat Jawa dari zaman kolonial ke kemerdekaan."
  },
  {
    id: 130, title: "Robohnya Surau Kami", author: "A.A. Navis",
    category: "Fiksi & Sastra", subcategory: "Klasik Nusantara",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-979-22-4190-7", pages: 164,
    price: 75000, discountPrice: null, stock: 30, soldCount: 1590, addedDate: "2026-10-23",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan cerpen satir klasik Indonesia tentang keseimbangan ibadah dan tanggung jawab sosial."
  },
  {
    id: 131, title: "Tenggelamnya Kapal Van der Wijck", author: "Buya Hamka",
    category: "Fiksi & Sastra", subcategory: "Klasik Nusantara",
    publisher: "Gema Insani", year: 2023, isbn: "978-602-250-417-7", pages: 276,
    price: 88000, discountPrice: 74800, stock: 32, soldCount: 2340, addedDate: "2026-11-08",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Tragedi cinta Zainuddin dan Hayati yang terhalang adat Minangkabau dan perbedaan status sosial."
  },
  {
    id: 132, title: "Siti Nurbaya", author: "Marah Rusli",
    category: "Fiksi & Sastra", subcategory: "Klasik Nusantara",
    publisher: "Balai Pustaka", year: 2022, isbn: "978-979-407-167-0", pages: 318,
    price: 79000, discountPrice: null, stock: 26, soldCount: 1620, addedDate: "2026-09-21",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Karya kanon sastra Balai Pustaka tentang pengorbanan cinta Siti Nurbaya dan Samsulbahri."
  },

  // --- Tambahan 12 Buku: Novel ---
  {
    id: 133, title: "Bulan", author: "Tere Liye",
    category: "Novel", subcategory: "Fantasi & Petualangan",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-602-03-1474-7", pages: 400,
    price: 109000, discountPrice: null, stock: 34, soldCount: 2890, addedDate: "2026-10-19",
    image: "assets/books/bulan.jpg", isFeatured: false, isRecommended: false, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Petualangan kedua Raib, Seli, dan Ali menembus Klan Matahari yang penuh misteri dan turnamen besar."
  },
  {
    id: 134, title: "Matahari", author: "Tere Liye",
    category: "Novel", subcategory: "Fantasi & Petualangan",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-602-03-3211-6", pages: 400,
    price: 109000, discountPrice: null, stock: 31, soldCount: 2740, addedDate: "2026-10-20",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Ekspedisi menuju Klan Bintang jauh di perut bumi dengan teknologi canggih dan rahasia kuno."
  },
  {
    id: 135, title: "Bintang", author: "Tere Liye",
    category: "Novel", subcategory: "Fantasi & Petualangan",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-03-5117-9", pages: 392,
    price: 109000, discountPrice: 92650, stock: 29, soldCount: 2620, addedDate: "2026-10-21",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Misi mencari pasak bumi bersama Miss Selena untuk menyelamatkan keseimbangan dunia paralel."
  },
  {
    id: 136, title: "Rindu", author: "Tere Liye",
    category: "Novel", subcategory: "Inspiratif",
    publisher: "Republika Penerbit", year: 2023, isbn: "978-602-8997-90-4", pages: 544,
    price: 99000, discountPrice: null, stock: 27, soldCount: 2510, addedDate: "2026-11-01",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Perjalanan panjang kapal uap Blitar Holland pada 1938 yang membawa lima pertanyaan besar kehidupan."
  },
  {
    id: 137, title: "Sang Pemimpi", author: "Andrea Hirata",
    category: "Novel", subcategory: "Inspiratif",
    publisher: "Bentang Pustaka", year: 2022, isbn: "978-979-3062-92-1", pages: 292,
    price: 95000, discountPrice: null, stock: 25, soldCount: 2290, addedDate: "2026-10-07",
    image: "assets/books/sang-pemimpi.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah Ikal, Arai, dan Jimbron saat masa SMA di Belitung yang berani bermimpi menembus Sorbonne."
  },
  {
    id: 138, title: "Edensor", author: "Andrea Hirata",
    category: "Novel", subcategory: "Inspiratif",
    publisher: "Bentang Pustaka", year: 2022, isbn: "978-979-1227-02-5", pages: 312,
    price: 95000, discountPrice: null, stock: 22, soldCount: 1940, addedDate: "2026-10-08",
    image: "assets/books/edensor.jpg", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Petualangan Ikal dan Arai menempuh kuliah beasiswa di Prancis hingga menjelajahi daratan Eropa."
  },
  {
    id: 139, title: "Ranah 3 Warna", author: "Ahmad Fuadi",
    category: "Novel", subcategory: "Inspiratif",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-979-22-6325-1", pages: 473,
    price: 112000, discountPrice: null, stock: 24, soldCount: 2180, addedDate: "2026-10-26",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Lanjutan Negeri 5 Menara dengan mantra 'Man Shabara Zhafira' saat Alif menghadapi ujian kesabaran di Bandung hingga Kanada."
  },
  {
    id: 140, title: "Supernova: Ksatria, Puteri, dan Bintang Jatuh", author: "Dee Lestari",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Bentang Pustaka", year: 2022, isbn: "978-602-8811-45-3", pages: 288,
    price: 105000, discountPrice: null, stock: 21, soldCount: 1850, addedDate: "2026-10-15",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Novel pembuka seri Supernova yang memadukan sains, filsafat, dan kisah cinta dua penulis."
  },
  {
    id: 141, title: "Sabtu Bersama Bapak", author: "Adhitya Mulya",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "GagasMedia", year: 2023, isbn: "978-979-780-721-4", pages: 278,
    price: 88000, discountPrice: null, stock: 29, soldCount: 2340, addedDate: "2026-11-06",
    image: "assets/books/sabtu-bersama-bapak.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah mengharukan seorang ayah yang menyiapkan video pesan mingguan untuk mendampingi tumbuh kembang kedua putranya."
  },
  {
    id: 142, title: "Garis Waktu", author: "Fiersa Besari",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Mediakita", year: 2023, isbn: "978-979-794-525-1", pages: 212,
    price: 79000, discountPrice: 67150, stock: 33, soldCount: 2490, addedDate: "2026-11-09",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kumpulan prosa reflektif mengenai pertemuan, patah hati, dan keikhlasan melepaskan."
  },
  {
    id: 143, title: "Norwegian Wood", author: "Haruki Murakami",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-602-424-110-0", pages: 432,
    price: 128000, discountPrice: null, stock: 20, soldCount: 2120, addedDate: "2026-11-11",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Memoar masa muda Toru Watanabe di Tokyo era 1960-an antara cinta, kehilangan, dan pencarian kedewasaan."
  },
  {
    id: 144, title: "Kafka on the Shore", author: "Haruki Murakami",
    category: "Novel", subcategory: "Misteri & Hangat",
    publisher: "Kepustakaan Populer Gramedia", year: 2024, isbn: "978-602-481-612-4", pages: 616,
    price: 155000, discountPrice: null, stock: 18, soldCount: 1790, addedDate: "2026-11-20",
    image: "assets/books/kafka-on-the-shore.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Dua alur cerita surealis antara remaja pelarian Kafka Tamura dan Pak Nakata yang bisa berbicara dengan kucing."
  },

  // --- Tambahan 12 Buku: Pengembangan Diri ---
  {
    id: 145, title: "Grit: The Power of Passion and Perseverance", author: "Angela Duckworth",
    category: "Pengembangan Diri", subcategory: "Kebiasaan & Produktivitas",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-2191-3", pages: 416,
    price: 115000, discountPrice: null, stock: 26, soldCount: 2240, addedDate: "2026-10-28",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Mengungkap mengapa ketekunan dan semangat jangka panjang lebih menentukan keberhasilan dibanding bakat semata."
  },
  {
    id: 146, title: "Mindset: The New Psychology of Success", author: "Carol S. Dweck",
    category: "Pengembangan Diri", subcategory: "Kebiasaan & Produktivitas",
    publisher: "Penerbit Baca", year: 2023, isbn: "978-602-6486-41-7", pages: 344,
    price: 108000, discountPrice: 91800, stock: 31, soldCount: 2890, addedDate: "2026-11-03",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Perbedaan mendasar antara fixed mindset dan growth mindset dalam belajar, karier, dan pengasuhan anak."
  },
  {
    id: 147, title: "Berani Tidak Disukai", author: "Ichiro Kishimi & Fumitake Koga",
    category: "Pengembangan Diri", subcategory: "Filosofi Hidup",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-3321-3", pages: 350,
    price: 98000, discountPrice: null, stock: 38, soldCount: 3640, addedDate: "2026-11-07",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Dialog antara seorang filsuf dan pemuda mengenai psikologi Alfred Adler untuk merdeka dari validasi orang lain."
  },
  {
    id: 148, title: "Berani Bahagia", author: "Ichiro Kishimi & Fumitake Koga",
    category: "Pengembangan Diri", subcategory: "Filosofi Hidup",
    publisher: "Gramedia Pustaka Utama", year: 2024, isbn: "978-602-06-4488-2", pages: 320,
    price: 98000, discountPrice: null, stock: 28, soldCount: 2410, addedDate: "2026-11-16",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Sekuel Berani Tidak Disukai yang membahas penerapan psikologi Adler dalam pekerjaan, cinta, dan kepercayaan."
  },
  {
    id: 149, title: "Make Time", author: "Jake Knapp & John Zeratsky",
    category: "Pengembangan Diri", subcategory: "Kebiasaan & Produktivitas",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-3991-8", pages: 312,
    price: 105000, discountPrice: null, stock: 24, soldCount: 1840, addedDate: "2026-10-25",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "87 taktik praktis menata hari agar terhindar dari jebakan kesibukan dan fokus pada hal bermakna."
  },
  {
    id: 150, title: "Essentialism", author: "Greg McKeown",
    category: "Pengembangan Diri", subcategory: "Kebiasaan & Produktivitas",
    publisher: "Bhuana Ilmu Populer", year: 2023, isbn: "978-623-04-0118-3", pages: 288,
    price: 110000, discountPrice: null, stock: 22, soldCount: 1920, addedDate: "2026-10-30",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Seni disiplin mengejar lebih sedikit hal namun menghasilkan dampak jauh lebih besar."
  },
  {
    id: 151, title: "Eat That Frog!", author: "Brian Tracy",
    category: "Pengembangan Diri", subcategory: "Kebiasaan & Produktivitas",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-03-8210-4", pages: 152,
    price: 75000, discountPrice: 63750, stock: 34, soldCount: 2510, addedDate: "2026-10-18",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "21 cara ampuh menghentikan kebiasaan menunda dan menyelesaikan tugas tersulit di pagi hari."
  },
  {
    id: 152, title: "The Subtle Art Journal", author: "Mark Manson",
    category: "Pengembangan Diri", subcategory: "Filosofi Hidup",
    publisher: "Grasindo", year: 2024, isbn: "978-602-05-2910-2", pages: 208,
    price: 95000, discountPrice: null, stock: 26, soldCount: 1580, addedDate: "2026-11-12",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Jurnal latihan reflektif untuk memetakan nilai hidup pribadi dan mengelola stres harian."
  },
  {
    id: 153, title: "The Joy of Less", author: "Francine Jay",
    category: "Pengembangan Diri", subcategory: "Filosofi Hidup",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-3801-0", pages: 264,
    price: 89000, discountPrice: null, stock: 29, soldCount: 2140, addedDate: "2026-11-01",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Panduan merapikan barang, ruang, dan pikiran agar hidup terasa lebih ringan dan lapang."
  },
  {
    id: 154, title: "Quarter Life Crisis", author: "Gerda & Tim Psikologi",
    category: "Pengembangan Diri", subcategory: "Filosofi Hidup",
    publisher: "Bhuana Ilmu Populer", year: 2024, isbn: "978-623-04-0991-5", pages: 216,
    price: 82000, discountPrice: null, stock: 31, soldCount: 1970, addedDate: "2026-11-14",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Teman diskusi bagi usia 20-an yang sedang menghadapi kebimbangan karier, relasi, dan ekspektasi hidup."
  },
  {
    id: 155, title: "Slow Living: Seni Menikmati Hidup", author: "Sabrina Ara",
    category: "Pengembangan Diri", subcategory: "Filosofi Hidup",
    publisher: "Anak Hebat Indonesia", year: 2024, isbn: "978-623-164-210-3", pages: 200,
    price: 74000, discountPrice: null, stock: 27, soldCount: 1640, addedDate: "2026-11-18",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Mengajak pembaca keluar dari budaya serba terburu-buru menuju ritme hidup yang tenang dan penuh kesadaran."
  },
  {
    id: 156, title: "12 Rules for Life", author: "Jordan B. Peterson",
    category: "Pengembangan Diri", subcategory: "Filosofi Hidup",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-4129-4", pages: 480,
    price: 145000, discountPrice: null, stock: 19, soldCount: 2090, addedDate: "2026-10-22",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Dua belas prinsip psikologis dan filosofis mengenai tanggung jawab pribadi, kedisiplinan, dan makna hidup."
  },

  // --- Tambahan 12 Buku: Bisnis & Ekonomi ---
  {
    id: 157, title: "Cashflow Quadrant", author: "Robert T. Kiyosaki",
    category: "Bisnis & Ekonomi", subcategory: "Keuangan Pribadi",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-979-22-4901-9", pages: 380,
    price: 88000, discountPrice: null, stock: 26, soldCount: 2480, addedDate: "2026-10-10",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Penjelasan empat kuadran penghasilan (E, S, B, I) dan strategi berpindah ke kuadran pemilik bisnis serta investor."
  },
  {
    id: 158, title: "Secrets of the Millionaire Mind", author: "T. Harv Eker",
    category: "Bisnis & Ekonomi", subcategory: "Keuangan Pribadi",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-979-22-1823-7", pages: 248,
    price: 85000, discountPrice: 72250, stock: 29, soldCount: 2310, addedDate: "2026-10-24",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Membongkar blueprint keuangan bawah sadar seseorang untuk menumbuhkan kecerdasan finansial jangka panjang."
  },
  {
    id: 159, title: "The Richest Man in Babylon", author: "George S. Clason",
    category: "Bisnis & Ekonomi", subcategory: "Keuangan Pribadi",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-4812-5", pages: 168,
    price: 68000, discountPrice: null, stock: 34, soldCount: 2620, addedDate: "2026-10-29",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan perumpamaan klasik Babilonia mengenai prinsip menyisihkan 10% penghasilan, menabung, dan investasi aman."
  },
  {
    id: 160, title: "Blue Ocean Strategy", author: "W. Chan Kim & Renee Mauborgne",
    category: "Bisnis & Ekonomi", subcategory: "Kewirausahaan",
    publisher: "Serambi", year: 2023, isbn: "978-979-024-441-2", pages: 340,
    price: 135000, discountPrice: null, stock: 19, soldCount: 1740, addedDate: "2026-10-15",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Strategi menciptakan ruang pasar baru yang bebas dari persaingan berdarah lewat inovasi nilai."
  },
  {
    id: 161, title: "Business Model Generation", author: "Alexander Osterwalder",
    category: "Bisnis & Ekonomi", subcategory: "Kewirausahaan",
    publisher: "Elex Media Komputindo", year: 2023, isbn: "978-602-02-0912-6", pages: 288,
    price: 168000, discountPrice: null, stock: 16, soldCount: 1890, addedDate: "2026-10-17",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Panduan visual merancang dan mengevaluasi model bisnis menggunakan 9 blok Business Model Canvas."
  },
  {
    id: 162, title: "Rework", author: "Jason Fried & David Heinemeier Hansson",
    category: "Bisnis & Ekonomi", subcategory: "Kewirausahaan",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-979-22-6112-7", pages: 280,
    price: 95000, discountPrice: null, stock: 24, soldCount: 1680, addedDate: "2026-11-01",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Cara membangun bisnis kecil yang gesit, menguntungkan, dan bebas birokrasi berbelit."
  },
  {
    id: 163, title: "This Is Marketing", author: "Seth Godin",
    category: "Bisnis & Ekonomi", subcategory: "Kewirausahaan",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-3544-6", pages: 288,
    price: 102000, discountPrice: null, stock: 22, soldCount: 1540, addedDate: "2026-11-04",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Pemasaran modern berbasis empati, membangun kepercayaan komunitas, dan melayani audiens spesifik."
  },
  {
    id: 164, title: "Marketing 5.0: Technology for Humanity", author: "Philip Kotler & Hermawan Kartajaya",
    category: "Bisnis & Ekonomi", subcategory: "Kewirausahaan",
    publisher: "Gramedia Pustaka Utama", year: 2024, isbn: "978-602-06-5312-9", pages: 256,
    price: 128000, discountPrice: 108800, stock: 25, soldCount: 2120, addedDate: "2026-11-13",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Integrasi kecerdasan buatan, analitik data, dan nilai kemanusiaan dalam strategi pemasaran abad ke-21."
  },
  {
    id: 165, title: "Principles: Life and Work", author: "Ray Dalio",
    category: "Bisnis & Ekonomi", subcategory: "Investasi",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-602-481-512-7", pages: 592,
    price: 175000, discountPrice: null, stock: 15, soldCount: 1710, addedDate: "2026-10-21",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Prinsip pengambilan keputusan berbasis meritokrasi ide dari pendiri hedge fund terbesar dunia."
  },
  {
    id: 166, title: "The Warren Buffett Way", author: "Robert G. Hagstrom",
    category: "Bisnis & Ekonomi", subcategory: "Investasi",
    publisher: "Elex Media Komputindo", year: 2023, isbn: "978-602-04-5512-9", pages: 360,
    price: 140000, discountPrice: null, stock: 18, soldCount: 1630, addedDate: "2026-10-16",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Membedah filosofi pemilihan saham fundamental dan kesabaran investasi jangka panjang ala Warren Buffett."
  },
  {
    id: 167, title: "Hooked: How to Build Habit-Forming Products", author: "Nir Eyal",
    category: "Bisnis & Ekonomi", subcategory: "Kewirausahaan",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-4198-0", pages: 256,
    price: 98000, discountPrice: null, stock: 23, soldCount: 1780, addedDate: "2026-11-09",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kerangka Hook Model (Trigger, Action, Variable Reward, Investment) untuk merancang produk digital yang dicintai."
  },
  {
    id: 168, title: "Freakonomics", author: "Steven D. Levitt & Stephen J. Dubner",
    category: "Bisnis & Ekonomi", subcategory: "Keuangan Pribadi",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-03-6902-0", pages: 344,
    price: 112000, discountPrice: null, stock: 20, soldCount: 1590, addedDate: "2026-10-27",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Mengungkap sisi tersembunyi ekonomi insentif dalam fenomena kehidupan sehari-hari dengan cara memikat."
  },

  // --- Tambahan 12 Buku: Pendidikan & Referensi ---
  {
    id: 169, title: "Tesaurus Alfabetis Bahasa Indonesia", author: "Pusat Bahasa",
    category: "Pendidikan & Referensi", subcategory: "Bahasa & Tata Bahasa",
    publisher: "Mizan", year: 2023, isbn: "978-979-433-574-1", pages: 688,
    price: 145000, discountPrice: null, stock: 16, soldCount: 1210, addedDate: "2026-10-14",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Daftar sinonim dan antonim kata bahasa Indonesia terlengkap untuk memperkaya tulisan akademik maupun kreatif."
  },
  {
    id: 170, title: "Kamus Inggris-Indonesia Indonesia-Inggris Lengkap", author: "John M. Echols & Hassan Shadily",
    category: "Pendidikan & Referensi", subcategory: "Bahasa & Tata Bahasa",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-979-22-9114-8", pages: 1280,
    price: 185000, discountPrice: 157250, stock: 20, soldCount: 2640, addedDate: "2026-10-19",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kamus standar dua arah paling otoritatif bagi pelajar, mahasiswa, penerjemah, dan akademisi di Indonesia."
  },
  {
    id: 171, title: "Basic English Grammar", author: "Betty Schrampfer Azar",
    category: "Pendidikan & Referensi", subcategory: "Bahasa & Tata Bahasa",
    publisher: "Binarupa Aksara", year: 2023, isbn: "978-979-583-911-8", pages: 512,
    price: 138000, discountPrice: null, stock: 22, soldCount: 1690, addedDate: "2026-10-11",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Panduan dasar tata bahasa Inggris dengan bagan penjelasan jelas dan ratusan soal latihan komunikatif."
  },
  {
    id: 172, title: "Metodologi Penelitian Bisnis & Manajemen", author: "Prof. Dr. Sugiyono",
    category: "Pendidikan & Referensi", subcategory: "Metodologi Riset",
    publisher: "Alfabeta", year: 2024, isbn: "978-602-289-612-8", pages: 460,
    price: 128000, discountPrice: null, stock: 24, soldCount: 1720, addedDate: "2026-11-08",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Panduan menyusun instrumen survei, kuesioner, dan pengolahan data riset untuk mahasiswa ekonomi dan bisnis."
  },
  {
    id: 173, title: "Panduan Resmi UTBK-SNBT Saintek & Soshum", author: "Tim Master Eduka",
    category: "Pendidikan & Referensi", subcategory: "Penulisan Akademik",
    publisher: "Grasindo", year: 2025, isbn: "978-602-05-3188-4", pages: 520,
    price: 155000, discountPrice: null, stock: 31, soldCount: 2380, addedDate: "2026-11-22",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Kumpulan soal TPS, literasi bahasa, dan penalaran matematika lengkap dengan pembahasan strategi cepat lulus PTN."
  },
  {
    id: 174, title: "Bank Soal CPNS & PPPK Terlengkap", author: "Tim Bintang Cendekia",
    category: "Pendidikan & Referensi", subcategory: "Penulisan Akademik",
    publisher: "Grasindo", year: 2025, isbn: "978-602-05-3195-2", pages: 480,
    price: 142000, discountPrice: 120700, stock: 29, soldCount: 2150, addedDate: "2026-11-20",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Paket latihan TWK, TIU, dan TKP berbasis kisi-kisi terbaru lengkap dengan kunci jawaban analisis."
  },
  {
    id: 175, title: "Tata Bahasa Baku Bahasa Indonesia", author: "Hasan Alwi dkk.",
    category: "Pendidikan & Referensi", subcategory: "Bahasa & Tata Bahasa",
    publisher: "Balai Pustaka", year: 2023, isbn: "978-979-407-177-9", pages: 540,
    price: 130000, discountPrice: null, stock: 17, soldCount: 1290, addedDate: "2026-10-05",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Buku rujukan resmi tata kalimat, morfologi, sintaksis, dan semantik bahasa Indonesia standar."
  },
  {
    id: 176, title: "Pengantar Ilmu Ekonomi (Mikro & Makro)", author: "Sadono Sukirno",
    category: "Pendidikan & Referensi", subcategory: "Penulisan Akademik",
    publisher: "Rajawali Pers", year: 2023, isbn: "978-979-769-510-1", pages: 468,
    price: 148000, discountPrice: null, stock: 21, soldCount: 1840, addedDate: "2026-10-15",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Buku ajar wajib mahasiswa fakultas ekonomi tentang teori penawaran, permintaan, inflasi, dan kebijakan fiskal."
  },
  {
    id: 177, title: "Akuntansi Pengantar 1", author: "Slamet Sugiri",
    category: "Pendidikan & Referensi", subcategory: "Penulisan Akademik",
    publisher: "UPP STIM YKPN", year: 2023, isbn: "978-602-1286-14-2", pages: 310,
    price: 115000, discountPrice: null, stock: 19, soldCount: 1320, addedDate: "2026-10-09",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Memahami siklus akuntansi dasar, jurnal umum, buku besar, hingga penyusunan laporan keuangan perusahaan."
  },
  {
    id: 178, title: "Kamus Istilah Kedokteran & Kesehatan", author: "Dorland",
    category: "Pendidikan & Referensi", subcategory: "Bahasa & Tata Bahasa",
    publisher: "EGC", year: 2024, isbn: "978-623-203-211-8", pages: 1120,
    price: 165000, discountPrice: null, stock: 14, soldCount: 1180, addedDate: "2026-11-01",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Referensi terminologi medis tepercaya untuk mahasiswa kedokteran, keperawatan, farmasi, dan tenaga kesehatan."
  },
  {
    id: 179, title: "Cara Cepat Menguasai Bahasa Jepang N5-N4", author: "Tim Redaksi BIP",
    category: "Pendidikan & Referensi", subcategory: "Bahasa & Tata Bahasa",
    publisher: "Bhuana Ilmu Populer", year: 2024, isbn: "978-623-04-1288-5", pages: 272,
    price: 89000, discountPrice: null, stock: 28, soldCount: 1540, addedDate: "2026-11-14",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Panduan Hiragana, Katakana, Kanji dasar, dan pola kalimat persiapan ujian JLPT N5 dan N4."
  },
  {
    id: 180, title: "Belajar Mandiri Bahasa Korea TOPIK I", author: "Tim Bahasa BIP",
    category: "Pendidikan & Referensi", subcategory: "Bahasa & Tata Bahasa",
    publisher: "Bhuana Ilmu Populer", year: 2024, isbn: "978-623-04-1319-6", pages: 256,
    price: 94000, discountPrice: null, stock: 30, soldCount: 1790, addedDate: "2026-11-18",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Mengenal aksara Hangeul, kosakata harian, dan percakapan dasar Korea disertai latihan soal TOPIK I."
  },

  // --- Tambahan 12 Buku: Agama & Spiritualitas ---
  {
    id: 181, title: "Membumikan Al-Qur'an", author: "M. Quraish Shihab",
    category: "Agama & Spiritualitas", subcategory: "Kajian Spiritual",
    publisher: "Mizan", year: 2023, isbn: "978-979-433-442-3", pages: 656,
    price: 135000, discountPrice: null, stock: 18, soldCount: 1680, addedDate: "2026-10-18",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kajian tematik mengenai fungsi dan peran wahyu Al-Qur'an dalam menjawab persoalan kemasyarakatan modern."
  },
  {
    id: 182, title: "Wawasan Al-Qur'an", author: "M. Quraish Shihab",
    category: "Agama & Spiritualitas", subcategory: "Kajian Spiritual",
    publisher: "Mizan", year: 2023, isbn: "978-979-433-443-0", pages: 736,
    price: 142000, discountPrice: null, stock: 16, soldCount: 1590, addedDate: "2026-10-19",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Tafsir maudhu'i atas beragam aspek kehidupan mulai dari manusia, ilmu pengetahuan, ekonomi, hingga toleransi."
  },
  {
    id: 183, title: "Tasawuf Modern", author: "Buya Hamka",
    category: "Agama & Spiritualitas", subcategory: "Refleksi Hati",
    publisher: "Republika Penerbit", year: 2023, isbn: "978-602-8997-98-0", pages: 312,
    price: 98000, discountPrice: 83300, stock: 29, soldCount: 2420, addedDate: "2026-11-02",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Karya klasik Buya Hamka tentang jalan meraih kebahagiaan sejati melalui kebersihan hati dan akhlak mulia."
  },
  {
    id: 184, title: "Lembaga Budi", author: "Buya Hamka",
    category: "Agama & Spiritualitas", subcategory: "Refleksi Hati",
    publisher: "Republika Penerbit", year: 2023, isbn: "978-602-0822-21-1", pages: 210,
    price: 85000, discountPrice: null, stock: 24, soldCount: 1480, addedDate: "2026-10-22",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Uraian mendalam tentang budi pekerti luhur, kejujuran, keberanian, dan adab bergaul dalam masyarakat."
  },
  {
    id: 185, title: "Falsafah Hidup", author: "Buya Hamka",
    category: "Agama & Spiritualitas", subcategory: "Refleksi Hati",
    publisher: "Republika Penerbit", year: 2023, isbn: "978-602-0822-19-8", pages: 336,
    price: 95000, discountPrice: null, stock: 22, soldCount: 1520, addedDate: "2026-10-23",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Memaknai tujuan hidup manusia berdasarkan tuntunan akal sehat, ilmu pengetahuan, dan iman."
  },
  {
    id: 186, title: "Al-Hikam: Untaian Hikmah Ibnu Atha'illah", author: "Ibnu Atha'illah",
    category: "Agama & Spiritualitas", subcategory: "Refleksi Hati",
    publisher: "Turos Pustaka", year: 2023, isbn: "978-623-7327-18-9", pages: 380,
    price: 110000, discountPrice: null, stock: 21, soldCount: 1740, addedDate: "2026-10-28",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan aforisma spiritual klasik disertai syarah ringkas untuk melatih keikhlasan dan tawakal."
  },
  {
    id: 187, title: "Ihya Ulumuddin (Ringkasan)", author: "Imam Al-Ghazali",
    category: "Agama & Spiritualitas", subcategory: "Kajian Spiritual",
    publisher: "Khatulistiwa Press", year: 2023, isbn: "978-602-8812-33-7", pages: 688,
    price: 155000, discountPrice: 131750, stock: 17, soldCount: 1890, addedDate: "2026-11-06",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Intisari karya monumental Imam Al-Ghazali mengenai ilmu, adab ibadah, penyelamatan jiwa, dan keutamaan akhlak."
  },
  {
    id: 188, title: "Bulughul Maram", author: "Ibnu Hajar Al-Asqalani",
    category: "Agama & Spiritualitas", subcategory: "Kajian Spiritual",
    publisher: "Ummul Qura", year: 2023, isbn: "978-602-7637-61-0", pages: 816,
    price: 148000, discountPrice: null, stock: 19, soldCount: 1610, addedDate: "2026-10-14",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kitab hadis hukum paling populer sebagai rujukan dalil ibadah dan muamalah dalam kajian Islam."
  },
  {
    id: 189, title: "Menjadi Muslimah Tangguh & Bahagia", author: "Oki Setiana Dewi",
    category: "Agama & Spiritualitas", subcategory: "Motivasi Islami",
    publisher: "Mizania", year: 2024, isbn: "978-602-418-291-5", pages: 216,
    price: 79000, discountPrice: null, stock: 27, soldCount: 1390, addedDate: "2026-11-15",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Kisah inspiratif dan motivasi bagi perempuan dalam menjalankan peran keluarga, karier, serta pengabdian."
  },
  {
    id: 190, title: "Kun Anta: Jadilah Dirimu Sendiri", author: "Habib Ali Al-Jufri",
    category: "Agama & Spiritualitas", subcategory: "Motivasi Islami",
    publisher: "Noura Books", year: 2024, isbn: "978-623-242-310-7", pages: 224,
    price: 82000, discountPrice: null, stock: 25, soldCount: 1440, addedDate: "2026-11-12",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Nasihat lembut mengenai jati diri, kasih sayang sesama, dan menemukan kedamaian dalam keimanan."
  },
  {
    id: 191, title: "Berdamai dengan Takdir", author: "M. Quraish Shihab",
    category: "Agama & Spiritualitas", subcategory: "Refleksi Hati",
    publisher: "Lentera Hati", year: 2024, isbn: "978-602-7720-99-8", pages: 232,
    price: 88000, discountPrice: null, stock: 28, soldCount: 1720, addedDate: "2026-11-19",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Menjelaskan makna ikhtiar, doa, qada, dan qadar agar hati tetap tegar menghadapi ujian hidup."
  },
  {
    id: 192, title: "Kisah Para Sahabat Nabi (Hayatus Sahabah)", author: "Syaikh Yusuf Al-Kandahlawi",
    category: "Agama & Spiritualitas", subcategory: "Kajian Spiritual",
    publisher: "Ummul Qura", year: 2023, isbn: "978-602-7637-77-1", pages: 980,
    price: 175000, discountPrice: null, stock: 15, soldCount: 1510, addedDate: "2026-10-10",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Rekaman keteladanan pengorbanan, persaudaraan, dan kesetiaan generasi sahabat Rasulullah SAW."
  },

  // --- Tambahan 12 Buku: Sejarah & Biografi ---
  {
    id: 193, title: "Max Havelaar", author: "Multatuli",
    category: "Sejarah & Biografi", subcategory: "Sejarah Nusantara",
    publisher: "Qanita", year: 2023, isbn: "978-602-402-118-4", pages: 432,
    price: 115000, discountPrice: null, stock: 20, soldCount: 1620, addedDate: "2026-10-16",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Karya klasik yang mengungkap ketidakadilan sistem tanam paksa di Lebak pada masa kolonial Hindia Belanda."
  },
  {
    id: 194, title: "Habis Gelap Terbitlah Terang", author: "R.A. Kartini",
    category: "Sejarah & Biografi", subcategory: "Biografi Tokoh",
    publisher: "Balai Pustaka", year: 2023, isbn: "978-979-407-028-4", pages: 280,
    price: 78000, discountPrice: null, stock: 26, soldCount: 1490, addedDate: "2026-10-20",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan surat bersejarah R.A. Kartini tentang emansipasi perempuan, pendidikan, dan kemajuan bangsa."
  },
  {
    id: 195, title: "Tan Malaka: Bapak Republik yang Dilupakan", author: "Harry A. Poeze",
    category: "Sejarah & Biografi", subcategory: "Biografi Tokoh",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-602-424-391-3", pages: 512,
    price: 160000, discountPrice: 136000, stock: 16, soldCount: 1580, addedDate: "2026-11-01",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Biografi historis mendalam tentang pengembaraan politik dan gagasan kemerdekaan Tan Malaka."
  },
  {
    id: 196, title: "Sutan Sjahrir: Perjuangan & Pemikiran", author: "Rosihan Anwar",
    category: "Sejarah & Biografi", subcategory: "Biografi Tokoh",
    publisher: "Penerbit Buku Kompas", year: 2023, isbn: "978-979-709-641-0", pages: 344,
    price: 125000, discountPrice: null, stock: 17, soldCount: 1210, addedDate: "2026-10-12",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Menelusuri peran diplomatis Perdana Menteri pertama RI dalam mempertahankan kedaulatan Indonesia."
  },
  {
    id: 197, title: "A History of the World in 100 Objects", author: "Neil MacGregor",
    category: "Sejarah & Biografi", subcategory: "Sejarah Dunia",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-602-481-011-5", pages: 736,
    price: 195000, discountPrice: null, stock: 12, soldCount: 1120, addedDate: "2026-10-08",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Sejarah peradaban manusia selama dua juta tahun yang diceritakan melalui 100 artefak Museum Inggris."
  },
  {
    id: 198, title: "Steve Jobs", author: "Walter Isaacson",
    category: "Sejarah & Biografi", subcategory: "Biografi Tokoh",
    publisher: "Bentang Pustaka", year: 2023, isbn: "978-602-8811-69-9", pages: 728,
    price: 178000, discountPrice: 151300, stock: 21, soldCount: 2640, addedDate: "2026-11-04",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Biografi resmi pendiri Apple tentang obsesi kesempurnaan desain, inovasi teknologi, dan kepemimpinan."
  },
  {
    id: 199, title: "Elon Musk", author: "Walter Isaacson",
    category: "Sejarah & Biografi", subcategory: "Biografi Tokoh",
    publisher: "Bentang Pustaka", year: 2024, isbn: "978-623-186-210-5", pages: 688,
    price: 188000, discountPrice: null, stock: 19, soldCount: 2290, addedDate: "2026-11-18",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Liputan dekat selama dua tahun mengikuti perjalanan pendiri SpaceX, Tesla, dan revolusi industri antariksa."
  },
  {
    id: 200, title: "Leonardo da Vinci", author: "Walter Isaacson",
    category: "Sejarah & Biografi", subcategory: "Biografi Tokoh",
    publisher: "Bentang Pustaka", year: 2023, isbn: "978-602-291-512-6", pages: 640,
    price: 185000, discountPrice: null, stock: 15, soldCount: 1540, addedDate: "2026-10-25",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Potret keingintahuan tak terbatas sang maestro Renaisans yang memadukan seni lukis, anatomi, dan teknik."
  },
  {
    id: 201, title: "Shoe Dog: A Memoir by the Creator of Nike", author: "Phil Knight",
    category: "Sejarah & Biografi", subcategory: "Biografi Tokoh",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-2814-1", pages: 456,
    price: 138000, discountPrice: null, stock: 24, soldCount: 2410, addedDate: "2026-11-03",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah jujur penuh liku membangun merek sepatu olahraga global bermodal pinjaman awal lima puluh dolar."
  },
  {
    id: 202, title: "Becoming", author: "Michelle Obama",
    category: "Sejarah & Biografi", subcategory: "Biografi Tokoh",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-3109-7", pages: 512,
    price: 165000, discountPrice: null, stock: 18, soldCount: 1940, addedDate: "2026-10-19",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Memoar personal tentang masa kecil di Chicago, perjalanan karier, dan delapan tahun di Gedung Putih."
  },
  {
    id: 203, title: "Educated", author: "Tara Westover",
    category: "Sejarah & Biografi", subcategory: "Biografi Tokoh",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-4391-5", pages: 528,
    price: 128000, discountPrice: null, stock: 22, soldCount: 2350, addedDate: "2026-11-07",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah nyata luar biasa perjuangan seorang anak yang tumbuh tanpa sekolah formal hingga meraih gelar doktor di Cambridge."
  },
  {
    id: 204, title: "Nusantara: Sejarah Indonesia", author: "Bernard H.M. Vlekke",
    category: "Sejarah & Biografi", subcategory: "Sejarah Nusantara",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-979-91-0107-5", pages: 520,
    price: 155000, discountPrice: null, stock: 16, soldCount: 1410, addedDate: "2026-10-15",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Karya historiografi klasik mengenai dinamika kerajaan Sriwijaya, Majapahit, hingga masa Hindia Belanda."
  },

  // --- Tambahan 12 Buku: Komik & Manga ---
  {
    id: 205, title: "One Piece Vol. 106", author: "Eiichiro Oda",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2025, isbn: "978-623-00-5588-7", pages: 208,
    price: 45000, discountPrice: null, stock: 58, soldCount: 3420, addedDate: "2026-11-28",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Rahasia ilmuwan jenius Dr. Vegapunk mulai terungkap saat kru Topi Jerami menjelajahi laboratorium masa depan."
  },
  {
    id: 206, title: "Chainsaw Man Vol. 1", author: "Tatsuki Fujimoto",
    category: "Komik & Manga", subcategory: "Action Fantasy",
    publisher: "m&c!", year: 2024, isbn: "978-623-03-0844-5", pages: 192,
    price: 48000, discountPrice: null, stock: 44, soldCount: 2890, addedDate: "2026-11-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Denji yang miskin membuat kontrak dengan iblis gergaji Pochita dan bergabung menjadi pemburu iblis."
  },
  {
    id: 207, title: "Blue Lock Vol. 1", author: "Muneyuki Kaneshiro",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-00-3112-0", pages: 200,
    price: 48000, discountPrice: 40800, stock: 46, soldCount: 2740, addedDate: "2026-11-03",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Tiga ratus striker muda Jepang dikarantina dalam program latihan ekstrem demi melahirkan penyerang terbaik dunia."
  },
  {
    id: 208, title: "My Hero Academia Vol. 35", author: "Kohei Horikoshi",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "m&c!", year: 2024, isbn: "978-623-03-1022-6", pages: 196,
    price: 48000, discountPrice: null, stock: 38, soldCount: 2210, addedDate: "2026-11-12",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Pertarungan besar antara aliansi pahlawan profesional melawan kekuatan All For One memasuki babak penentu."
  },
  {
    id: 209, title: "Tokyo Revengers Vol. 1", author: "Ken Wakui",
    category: "Komik & Manga", subcategory: "Action Fantasy",
    publisher: "Elex Media Komputindo", year: 2023, isbn: "978-623-00-2910-3", pages: 192,
    price: 48000, discountPrice: null, stock: 34, soldCount: 2150, addedDate: "2026-10-15",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Takemichi Hanagaki melakukan perjalanan waktu 12 tahun ke masa SMP untuk menyelamatkan orang-orang terdekatnya."
  },
  {
    id: 210, title: "Slam Dunk (New Edition) Vol. 1", author: "Takehiko Inoue",
    category: "Komik & Manga", subcategory: "Shonen",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-00-4412-1", pages: 240,
    price: 65000, discountPrice: null, stock: 30, soldCount: 2640, addedDate: "2026-11-08",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Edisi cetak ulang berkertas tebal kisah Hanamichi Sakuragi si berandalan SMA Shohoku yang jatuh cinta pada bola basket."
  },
  {
    id: 211, title: "Dragon Ball Super Vol. 19", author: "Akira Toriyama & Toyotarou",
    category: "Komik & Manga", subcategory: "Action Fantasy",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-00-4890-7", pages: 192,
    price: 45000, discountPrice: null, stock: 35, soldCount: 1980, addedDate: "2026-10-28",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Goku dan Vegeta mempelajari rahasia masa lalu bangsa Saiyan dan Bardock saat bertarung melawan Gas."
  },
  {
    id: 212, title: "Frieren: Beyond Journey's End Vol. 1", author: "Kanehito Yamada",
    category: "Komik & Manga", subcategory: "Action Fantasy",
    publisher: "m&c!", year: 2025, isbn: "978-623-03-1140-7", pages: 192,
    price: 50000, discountPrice: null, stock: 42, soldCount: 2840, addedDate: "2026-11-24",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Kisah mengharukan penyihir elf Frieren yang menelusuri kembali jejak rekan petualangannya setelah mengalahkan Raja Iblis."
  },
  {
    id: 213, title: "Sakamoto Days Vol. 1", author: "Yuto Suzuki",
    category: "Komik & Manga", subcategory: "Action Fantasy",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-00-5204-6", pages: 192,
    price: 48000, discountPrice: null, stock: 39, soldCount: 2190, addedDate: "2026-11-16",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Mantan pembunuh bayaran legendaris Taro Sakamoto kini hidup damai menjaga toko kelontong bersama keluarganya."
  },
  {
    id: 214, title: "Yotsuba&! Vol. 15", author: "Kiyohiko Azuma",
    category: "Komik & Manga", subcategory: "Komedi & Keluarga",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-00-4990-4", pages: 184,
    price: 45000, discountPrice: null, stock: 32, soldCount: 1620, addedDate: "2026-10-30",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kehangatan dan keluguan Yotsuba yang ceria menjelajahi hal-hal sederhana di sekitar rumah barunya."
  },
  {
    id: 215, title: "Gundala: Putra Petir (Komik Klasik)", author: "Hasmi",
    category: "Komik & Manga", subcategory: "Action Fantasy",
    publisher: "Bumilangit Komik", year: 2023, isbn: "978-602-5388-11-8", pages: 160,
    price: 85000, discountPrice: 72250, stock: 24, soldCount: 1410, addedDate: "2026-10-18",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Edisi restorasi kisah legendaris pahlawan super Indonesia Sancaka sang penguasa petir."
  },
  {
    id: 216, title: "Tahilalats: Mindblowon", author: "Nutfadli Muzakki",
    category: "Komik & Manga", subcategory: "Komedi & Keluarga",
    publisher: "Loveable", year: 2024, isbn: "978-623-7211-18-1", pages: 148,
    price: 79000, discountPrice: null, stock: 29, soldCount: 1890, addedDate: "2026-11-10",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Kompilasi komik strip absurd penuh plot twist tak terduga yang menghibur pembaca lintas usia."
  },

  // --- Tambahan 12 Buku: Buku Anak ---
  {
    id: 217, title: "Why? Planet Bumi & Lingkungan", author: "YeaRimDang",
    category: "Buku Anak", subcategory: "Ensiklopedia Cilik",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-00-1881-2", pages: 160,
    price: 110000, discountPrice: null, stock: 28, soldCount: 2110, addedDate: "2026-11-01",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Komik sains populer anak yang menjelaskan ekosistem bumi, perubahan iklim, dan cara menjaga lingkungan."
  },
  {
    id: 218, title: "Why? Tubuh Manusia", author: "YeaRimDang",
    category: "Buku Anak", subcategory: "Ensiklopedia Cilik",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-00-1882-9", pages: 160,
    price: 110000, discountPrice: 93500, stock: 31, soldCount: 2340, addedDate: "2026-11-04",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Petualangan seru mengenal organ jantung, paru-paru, otak, dan sistem pencernaan manusia untuk anak."
  },
  {
    id: 219, title: "Why? Robot & Kecerdasan Buatan", author: "YeaRimDang",
    category: "Buku Anak", subcategory: "Ensiklopedia Cilik",
    publisher: "Elex Media Komputindo", year: 2025, isbn: "978-623-00-4920-1", pages: 160,
    price: 110000, discountPrice: null, stock: 26, soldCount: 1840, addedDate: "2026-11-21",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Pengenalan dunia robotika, sensor pintar, dan otomasi dalam format komik penuh warna."
  },
  {
    id: 220, title: "Seri Fabel Budi Pekerti: Semut & Belalang", author: "Kak Dina",
    category: "Buku Anak", subcategory: "Dongeng & Fabel",
    publisher: "Bhuana Ilmu Populer", year: 2023, isbn: "978-623-04-0611-2", pages: 48,
    price: 55000, discountPrice: null, stock: 35, soldCount: 1290, addedDate: "2026-10-14",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah fabel bergambar yang mengajarkan nilai kerja keras, menabung, dan saling tolong-menolong."
  },
  {
    id: 221, title: "Aku Anak Mandiri: Belajar Mengatur Waktu", author: "Watiek Ideo",
    category: "Buku Anak", subcategory: "Dongeng & Fabel",
    publisher: "Bhuana Ilmu Populer", year: 2024, isbn: "978-623-04-1410-0", pages: 64,
    price: 68000, discountPrice: null, stock: 30, soldCount: 1180, addedDate: "2026-11-10",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Cerita kebiasaan positif anak untuk bangun pagi, merapikan mainan, dan menyiapkan buku sekolah sendiri."
  },
  {
    id: 222, title: "Atlas Anak Bergambar: Keliling Dunia", author: "Tim BIP",
    category: "Buku Anak", subcategory: "Ensiklopedia Cilik",
    publisher: "Bhuana Ilmu Populer", year: 2024, isbn: "978-623-04-1199-4", pages: 96,
    price: 120000, discountPrice: null, stock: 21, soldCount: 1460, addedDate: "2026-10-29",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Mengenal benua, keajaiban dunia, satwa khas, dan budaya anak-anak di berbagai negara."
  },
  {
    id: 223, title: "Cerita Pengantar Tidur 365 Hari", author: "Tim Pustaka Anak",
    category: "Buku Anak", subcategory: "Dongeng & Fabel",
    publisher: "Grasindo", year: 2024, isbn: "978-602-05-2988-1", pages: 240,
    price: 135000, discountPrice: 114750, stock: 23, soldCount: 1920, addedDate: "2026-11-06",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Satu dongeng singkat setiap malam sepanjang tahun untuk mempererat ikatan orang tua dan buah hati."
  },
  {
    id: 224, title: "Belajar Membaca Lancar Tanpa Mengeja", author: "Kak Bimo",
    category: "Buku Anak", subcategory: "Aktivitas & Edukasi",
    publisher: "Grasindo", year: 2024, isbn: "978-602-05-2712-2", pages: 80,
    price: 48000, discountPrice: null, stock: 42, soldCount: 2050, addedDate: "2026-10-21",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Metode suku kata bertahap dengan huruf besar berwarna yang memudahkan anak usia PAUD-TK belajar membaca."
  },
  {
    id: 225, title: "Ensiklopedia Junior: Transportasi & Kendaraan", author: "Tim BIP",
    category: "Buku Anak", subcategory: "Ensiklopedia Cilik",
    publisher: "Bhuana Ilmu Populer", year: 2024, isbn: "978-623-04-1012-6", pages: 120,
    price: 98000, discountPrice: null, stock: 25, soldCount: 1340, addedDate: "2026-10-24",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Mengenal cara kerja kereta cepat, pesawat terbang, kapal selam, hingga roket ruang angkasa."
  },
  {
    id: 226, title: "Boardbook Pertama: Mengenal Hewan & Warna", author: "Tim BIP",
    category: "Buku Anak", subcategory: "Aktivitas & Edukasi",
    publisher: "Bhuana Ilmu Populer", year: 2024, isbn: "978-623-04-1344-8", pages: 24,
    price: 75000, discountPrice: null, stock: 34, soldCount: 1680, addedDate: "2026-11-13",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Buku karton tebal sudut tumpul aman untuk balita belajar kosakata hewan, bentuk, dan warna."
  },
  {
    id: 227, title: "Petualangan Detektif Cilik di Pulau Harta", author: "Enid Blyton",
    category: "Buku Anak", subcategory: "Cerita Rakyat",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-03-8912-7", pages: 216,
    price: 79000, discountPrice: null, stock: 27, soldCount: 1740, addedDate: "2026-10-16",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah klasik petualangan anak-anak memecahkan peta kuno di sebuah pulau karang penuh teka-teki."
  },
  {
    id: 228, title: "Lima Sekawan: Di Pulau Kirrin", author: "Enid Blyton",
    category: "Buku Anak", subcategory: "Cerita Rakyat",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-979-22-4110-5", pages: 228,
    price: 79000, discountPrice: null, stock: 29, soldCount: 1990, addedDate: "2026-10-18",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Seri pembuka Lima Sekawan saat Julian, Dick, Anne, George, dan Timmy si anjing menemukan kastil tua."
  },

  // --- Tambahan 12 Buku: Sains & Teknologi ---
  {
    id: 229, title: "The Pragmatic Programmer", author: "David Thomas & Andrew Hunt",
    category: "Sains & Teknologi", subcategory: "Pemrograman & AI",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-00-5122-3", pages: 352,
    price: 168000, discountPrice: 142800, stock: 18, soldCount: 2150, addedDate: "2026-11-08",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kebiasaan teknis, arsitektur perangkat lunak yang fleksibel, dan kebijaksanaan praktis bagi software engineer."
  },
  {
    id: 230, title: "JavaScript & Web Development Modern", author: "Budi Raharjo",
    category: "Sains & Teknologi", subcategory: "Pemrograman & AI",
    publisher: "Informatika", year: 2024, isbn: "978-623-7131-95-3", pages: 412,
    price: 125000, discountPrice: null, stock: 26, soldCount: 1740, addedDate: "2026-11-16",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Panduan menyeluruh HTML5, CSS3, ES6+, manipulasi DOM, dan komunikasi API untuk membangun aplikasi web modern."
  },
  {
    id: 231, title: "Basis Data Relasional & SQL Praktis", author: "Abdul Kadir",
    category: "Sains & Teknologi", subcategory: "Pemrograman & AI",
    publisher: "Andi Publisher", year: 2024, isbn: "978-623-01-3112-7", pages: 344,
    price: 115000, discountPrice: null, stock: 24, soldCount: 1480, addedDate: "2026-10-27",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Perancangan Entity-Relationship Diagram (ERD), normalisasi tabel, dan kueri SQL tingkat dasar hingga mahir."
  },
  {
    id: 232, title: "Machine Learning untuk Pemula", author: "Dr. Suyanto",
    category: "Sains & Teknologi", subcategory: "Pemrograman & AI",
    publisher: "Informatika", year: 2024, isbn: "978-623-7131-66-3", pages: 380,
    price: 138000, discountPrice: null, stock: 20, soldCount: 1610, addedDate: "2026-11-11",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Penjelasan klasifikasi, regresi, clustering, dan jaringan saraf tiruan disertai studi kasus Python."
  },
  {
    id: 233, title: "The Grand Design", author: "Stephen Hawking & Leonard Mlodinow",
    category: "Sains & Teknologi", subcategory: "Astronomi & Fisika",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-979-22-7201-7", pages: 216,
    price: 110000, discountPrice: null, stock: 19, soldCount: 1520, addedDate: "2026-10-19",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Mengulas teori M, mekanika kuantum, dan pertanyaan ilmiah terbesar mengenai asal mula alam semesta."
  },
  {
    id: 234, title: "Pale Blue Dot", author: "Carl Sagan",
    category: "Sains & Teknologi", subcategory: "Astronomi & Fisika",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-602-481-190-7", pages: 448,
    price: 135000, discountPrice: null, stock: 18, soldCount: 1690, addedDate: "2026-10-22",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Refleksi menyentuh Carl Sagan mengenai masa depan eksplorasi antariksa dan tanggung jawab menjaga Bumi."
  },
  {
    id: 235, title: "Brief Answers to the Big Questions", author: "Stephen Hawking",
    category: "Sains & Teknologi", subcategory: "Astronomi & Fisika",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-2910-0", pages: 272,
    price: 108000, discountPrice: null, stock: 25, soldCount: 1940, addedDate: "2026-11-02",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan pemikiran terakhir Stephen Hawking tentang lubang hitam, perjalanan waktu, dan masa depan kecerdasan buatan."
  },
  {
    id: 236, title: "Thinking, Fast and Slow", author: "Daniel Kahneman",
    category: "Sains & Teknologi", subcategory: "Sains Populer",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-3744-0", pages: 608,
    price: 155000, discountPrice: 131750, stock: 22, soldCount: 2890, addedDate: "2026-11-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Karya peraih Nobel mengenai dua sistem kerja otak manusia (Sistem 1 cepat & Sistem 2 analitis) dan bias kognitif."
  },
  {
    id: 237, title: "The Gene: An Intimate History", author: "Siddhartha Mukherjee",
    category: "Sains & Teknologi", subcategory: "Sains Populer",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-602-481-490-8", pages: 656,
    price: 175000, discountPrice: null, stock: 14, soldCount: 1380, addedDate: "2026-10-15",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Penelusuran sejarah penemuan DNA, hereditas, hingga teknologi rekayasa genetika CRISPR modern."
  },
  {
    id: 238, title: "Life 3.0: Being Human in the Age of Artificial Intelligence", author: "Max Tegmark",
    category: "Sains & Teknologi", subcategory: "Pemrograman & AI",
    publisher: "Kepustakaan Populer Gramedia", year: 2024, isbn: "978-602-481-633-9", pages: 432,
    price: 145000, discountPrice: null, stock: 19, soldCount: 1590, addedDate: "2026-11-19",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Diskusi mendalam tentang bagaimana kecerdasan buatan super akan mengubah pekerjaan, hukum, dan kesadaran manusia."
  },
  {
    id: 239, title: "Jaringan Komputer & Keamanan Siber", author: "Onno W. Purbo",
    category: "Sains & Teknologi", subcategory: "Pemrograman & AI",
    publisher: "Andi Publisher", year: 2024, isbn: "978-623-01-3401-2", pages: 320,
    price: 120000, discountPrice: null, stock: 23, soldCount: 1410, addedDate: "2026-11-09",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Dasar protokol TCP/IP, konfigurasi firewall, enkripsi jaringan, dan pencegahan serangan siber praktis."
  },
  {
    id: 240, title: "Biologi Sel & Molekuler Dasar", author: "Neil A. Campbell",
    category: "Sains & Teknologi", subcategory: "Sains Populer",
    publisher: "Erlangga", year: 2023, isbn: "978-602-486-901-4", pages: 540,
    price: 185000, discountPrice: null, stock: 15, soldCount: 1320, addedDate: "2026-10-10",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Buku referensi biologi standar internasional mengenai struktur sel, metabolisme, dan biologi molekuler."
  },

  // --- Tambahan 12 Buku: Seni & Kreativitas ---
  {
    id: 241, title: "Huruf Font Tipografi", author: "Surianto Rustan",
    category: "Seni & Kreativitas", subcategory: "Desain Grafis",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-979-22-6810-2", pages: 164,
    price: 148000, discountPrice: null, stock: 18, soldCount: 1490, addedDate: "2026-10-14",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Panduan anatomi huruf, klasifikasi typeface, pairing font, dan keterbacaan dalam desain visual."
  },
  {
    id: 242, title: "Mendesain Logo: Panduan Identitas Visual", author: "Surianto Rustan",
    category: "Seni & Kreativitas", subcategory: "Desain Grafis",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-979-22-5118-0", pages: 156,
    price: 145000, discountPrice: 123250, stock: 21, soldCount: 1680, addedDate: "2026-10-22",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Proses meriset brand, menyusun konsep logo, sistem grid, hingga menyusun panduan brand guidelines."
  },
  {
    id: 243, title: "Big Magic: Creative Living Beyond Fear", author: "Elizabeth Gilbert",
    category: "Seni & Kreativitas", subcategory: "Kreativitas Berkarya",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-03-3122-5", pages: 296,
    price: 112000, discountPrice: null, stock: 24, soldCount: 1840, addedDate: "2026-11-02",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Inspirasi bagi seniman, penulis, dan kreator untuk menaklukkan rasa takut gagal serta merayakan rasa ingin tahu."
  },
  {
    id: 244, title: "The Creative Act: A Way of Being", author: "Rick Rubin",
    category: "Seni & Kreativitas", subcategory: "Kreativitas Berkarya",
    publisher: "Kepustakaan Populer Gramedia", year: 2024, isbn: "978-602-481-810-4", pages: 432,
    price: 165000, discountPrice: null, stock: 20, soldCount: 2090, addedDate: "2026-11-18",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Meditasi puitis mengenai kepekaan artistik, proses menemukan ide, dan mencipta karya autentik."
  },
  {
    id: 245, title: "Menggambar Anatomi Manusia untuk Ilustrator", author: "Andrew Loomis",
    category: "Seni & Kreativitas", subcategory: "Ilustrasi",
    publisher: "Grasindo", year: 2024, isbn: "978-602-05-3012-2", pages: 210,
    price: 138000, discountPrice: null, stock: 16, soldCount: 1320, addedDate: "2026-10-28",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Referensi proporsi tubuh, gestur dinamis, kepala, dan ekspresi wajah bagi pelajar seni rupa dan ilustrator."
  },
  {
    id: 246, title: "Teknik Sketsa Arsitektur & Perkotaan", author: "Francis D.K. Ching",
    category: "Seni & Kreativitas", subcategory: "Ilustrasi",
    publisher: "Erlangga", year: 2023, isbn: "978-602-486-612-9", pages: 312,
    price: 158000, discountPrice: null, stock: 15, soldCount: 1180, addedDate: "2026-10-15",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Menguasai perspektif ruang, arsiran tekstur material, dan sketsa observasi bangunan di lapangan."
  },
  {
    id: 247, title: "Seni Membuat Film & Sinematografi Dasar", author: "Himawan Pratista",
    category: "Seni & Kreativitas", subcategory: "Fotografi",
    publisher: "Homerian Pustaka", year: 2023, isbn: "978-602-1812-88-4", pages: 280,
    price: 125000, discountPrice: null, stock: 19, soldCount: 1240, addedDate: "2026-10-20",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Memahami bahasa kamera, tata cahaya sinematik, penyuntingan gambar, serta struktur penceritaan film."
  },
  {
    id: 248, title: "Panduan Menulis Skenario Film & Serial", author: "Robert McKee",
    category: "Seni & Kreativitas", subcategory: "Kreativitas Berkarya",
    publisher: "Gramedia Pustaka Utama", year: 2024, isbn: "978-602-06-4998-6", pages: 448,
    price: 142000, discountPrice: null, stock: 17, soldCount: 1390, addedDate: "2026-11-10",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Prinsip struktur naskah tiga babak, pengembangan adegan, dan penulisan dialog bermuatan konflik."
  },
  {
    id: 249, title: "Desain UI/UX Aplikasi Web & Mobile", author: "Adi Nugroho",
    category: "Seni & Kreativitas", subcategory: "Desain Grafis",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-00-5288-6", pages: 264,
    price: 118000, discountPrice: 100300, stock: 26, soldCount: 1920, addedDate: "2026-11-15",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Langkah praktis riset pengguna, pembuatan wireframe, design system, dan prototyping interaktif."
  },
  {
    id: 250, title: "Dasar-Dasar Seni Rupa & Estetika", author: "Mikke Susanto",
    category: "Seni & Kreativitas", subcategory: "Ilustrasi",
    publisher: "Kanisius", year: 2023, isbn: "978-979-21-5512-9", pages: 240,
    price: 110000, discountPrice: null, stock: 18, soldCount: 1060, addedDate: "2026-10-12",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Pengenalan elemen rupa, sejarah aliran seni lukis modern, dan apresiasi karya kuratorial."
  },
  {
    id: 251, title: "Kerajinan Tangan Kertas & Origami Modern", author: "Tim Kreatif BIP",
    category: "Seni & Kreativitas", subcategory: "Ilustrasi",
    publisher: "Bhuana Ilmu Populer", year: 2024, isbn: "978-623-04-1255-7", pages: 128,
    price: 78000, discountPrice: null, stock: 29, soldCount: 1150, addedDate: "2026-11-03",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Proyek melipat kertas dekoratif, pop-up card, dan pembungkus kado unik untuk hobi maupun hadiah."
  },
  {
    id: 252, title: "Belajar Menggambar Manga Langkah demi Langkah", author: "Hikaru Hayashi",
    category: "Seni & Kreativitas", subcategory: "Ilustrasi",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-00-4712-2", pages: 176,
    price: 95000, discountPrice: null, stock: 31, soldCount: 1620, addedDate: "2026-11-12",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Panduan menggambar karakter manga, penintaan (inking), efek panel aksi, dan pewarnaan digital."
  },

  // --- Tambahan 12 Buku: Politik & Sosial ---
  {
    id: 253, title: "Dasar-Dasar Ilmu Politik", author: "Prof. Miriam Budiardjo",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-979-22-3494-7", pages: 540,
    price: 125000, discountPrice: null, stock: 28, soldCount: 2490, addedDate: "2026-10-14",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Buku pegangan utama mahasiswa ilmu politik mengenai konsep kekuasaan, demokrasi, konstitusi, dan partai politik."
  },
  {
    id: 254, title: "The Prince (Sang Penguasa)", author: "Niccolo Machiavelli",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Penerbit Narasi", year: 2023, isbn: "978-602-5792-44-1", pages: 168,
    price: 75000, discountPrice: null, stock: 26, soldCount: 1840, addedDate: "2026-10-19",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Risalah klasik Renaisans tentang realpolitik, strategi mempertahankan kekuasaan, dan stabilitas negara."
  },
  {
    id: 255, title: "Kontrak Sosial", author: "Jean-Jacques Rousseau",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Penerbit Narasi", year: 2023, isbn: "978-602-5792-55-7", pages: 204,
    price: 85000, discountPrice: null, stock: 22, soldCount: 1490, addedDate: "2026-10-23",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Pemikiran Pencerahan mengenai kedaulatan rakyat, kehendak umum, dan legitimasi pemerintahan modern."
  },
  {
    id: 256, title: "Imagined Communities", author: "Benedict Anderson",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Insist Press", year: 2023, isbn: "978-979-3457-29-1", pages: 344,
    price: 118000, discountPrice: null, stock: 19, soldCount: 1620, addedDate: "2026-10-27",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kajian terkenal mengenai asal-usul dan penyebaran nasionalisme melalui media cetak dan bahasa."
  },
  {
    id: 257, title: "Dunia Sophie (Sejarah Filsafat)", author: "Jostein Gaarder",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Mizan", year: 2024, isbn: "978-979-433-855-1", pages: 800,
    price: 148000, discountPrice: 125800, stock: 27, soldCount: 3120, addedDate: "2026-11-08",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Novel pengantar sejarah filsafat Barat dari filsuf Yunani kuno hingga abad modern lewat korespondensi misterius."
  },
  {
    id: 258, title: "The Origins of Political Order", author: "Francis Fukuyama",
    category: "Politik & Sosial", subcategory: "Ekonomi Politik",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-602-481-311-6", pages: 640,
    price: 175000, discountPrice: null, stock: 14, soldCount: 1290, addedDate: "2026-10-16",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Sejarah evolusi institusi politik mulai dari masyarakat kesukuan hingga lahirnya negara hukum modern."
  },
  {
    id: 259, title: "How Democracies Die", author: "Steven Levitsky & Daniel Ziblatt",
    category: "Politik & Sosial", subcategory: "Ekonomi Politik",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-3129-5", pages: 312,
    price: 115000, discountPrice: null, stock: 21, soldCount: 1840, addedDate: "2026-11-01",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Mengulas bagaimana kemunduran demokrasi modern kerap terjadi secara perlahan melalui pelemahan norma institusional."
  },
  {
    id: 260, title: "The Narrow Corridor", author: "Daron Acemoglu & James A. Robinson",
    category: "Politik & Sosial", subcategory: "Ekonomi Politik",
    publisher: "Elex Media Komputindo", year: 2024, isbn: "978-623-00-4419-0", pages: 590,
    price: 168000, discountPrice: null, stock: 15, soldCount: 1380, addedDate: "2026-11-06",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Keseimbangan dinamis antara kekuatan negara dan masyarakat sipil sebagai kunci terjaganya kebebasan warga."
  },
  {
    id: 261, title: "Nalar Warga: Komunikasi Politik Digital", author: "Tim Kajian Publik",
    category: "Politik & Sosial", subcategory: "Refleksi Kebangsaan",
    publisher: "Penerbit Buku Kompas", year: 2025, isbn: "978-623-346-711-7", pages: 248,
    price: 108000, discountPrice: null, stock: 23, soldCount: 1120, addedDate: "2026-11-24",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Membedah ruang publik media sosial, polarisasi opini, serta pentingnya literasi informasi bagi pemilih muda."
  },
  {
    id: 262, title: "Pengantar Ilmu Hukum & Konstitusi", author: "Prof. Jimly Asshiddiqie",
    category: "Politik & Sosial", subcategory: "Refleksi Kebangsaan",
    publisher: "Rajawali Pers", year: 2023, isbn: "978-979-769-712-9", pages: 372,
    price: 132000, discountPrice: null, stock: 18, soldCount: 1410, addedDate: "2026-10-11",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Konsep negara hukum, hak asasi manusia, dan ketatanegaraan Indonesia bagi mahasiswa hukum dan politik."
  },
  {
    id: 263, title: "Ekonomi Pembangunan & Kesejahteraan Sosial", author: "Mudrajad Kuncoro",
    category: "Politik & Sosial", subcategory: "Ekonomi Politik",
    publisher: "Erlangga", year: 2024, isbn: "978-602-486-812-3", pages: 416,
    price: 145000, discountPrice: null, stock: 17, soldCount: 1260, addedDate: "2026-10-30",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Analisis kebijakan pengentasan kemiskinan, ketimpangan wilayah, dan pembangunan ekonomi berkelanjutan."
  },
  {
    id: 264, title: "Peta Jalan Literasi & Pendidikan Nasional 2045", author: "Tim Analis Kebijakan",
    category: "Politik & Sosial", subcategory: "Refleksi Kebangsaan",
    publisher: "Penerbit Buku Kompas", year: 2026, isbn: "978-623-346-955-5", pages: 304,
    price: 130000, discountPrice: null, stock: 24, soldCount: 290, addedDate: "2026-12-02",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Rekomendasi strategis penguatan budaya baca, perpustakaan daerah, dan kualitas pendidikan menuju Indonesia Emas."
  },

  // =========================================================================
  // TAMBAHAN 12 JUDUL PRE-ORDER & RILISAN TERBARU (ID 265-276 | TOTAL 276)
  // =========================================================================
  {
    id: 265, title: "9 dari Nadira (Edisi Revisi)", author: "Leila S. Chudori",
    category: "Fiksi & Sastra", subcategory: "Sastra Indonesia",
    publisher: "Kepustakaan Populer Gramedia", year: 2026, isbn: "978-602-481-920-0", pages: 312,
    price: 115000, discountPrice: null, stock: 24, soldCount: 420, addedDate: "2026-12-03",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Sembilan kisah saling bertaut tentang Nadira Suwandi, seorang jurnalis muda yang mencari jati diri dan berdamai dengan tragedi keluarganya."
  },
  {
    id: 266, title: "The Way of Kings", author: "Brandon Sanderson",
    category: "Novel", subcategory: "Fantasi & Petualangan",
    publisher: "Noura Books", year: 2026, isbn: "978-623-242-480-7", pages: 1008,
    price: 189000, discountPrice: null, stock: 24, soldCount: 540, addedDate: "2026-12-04",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Jilid pembuka seri fantasi epik The Stormlight Archive tentang dunia Roshar yang dilanda badai dahsyat, perjuangan Kaladin, Dalinar, dan para Knight Radiant."
  },
  {
    id: 267, title: "Slow Productivity", author: "Cal Newport",
    category: "Pengembangan Diri", subcategory: "Kebiasaan & Produktivitas",
    publisher: "Gramedia Pustaka Utama", year: 2026, isbn: "978-602-06-6412-5", pages: 256,
    price: 112000, discountPrice: null, stock: 24, soldCount: 390, addedDate: "2026-12-03",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Tiga prinsip kerja bermakna tanpa kelelahan: kurangi beban paralel, bekerja pada ritme alami, dan fokus pada kualitas hasil jangka panjang."
  },
  {
    id: 268, title: "The Almanack of Naval Ravikant", author: "Eric Jorgenson",
    category: "Bisnis & Ekonomi", subcategory: "Kewirausahaan",
    publisher: "Elex Media Komputindo", year: 2026, isbn: "978-623-00-6102-8", pages: 242,
    price: 105000, discountPrice: 89250, stock: 24, soldCount: 480, addedDate: "2026-12-04",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Kumpulan pemikiran Naval Ravikant mengenai cara membangun kekayaan melalui leverage, keahlian spesifik, serta meraih ketenangan pikiran."
  },
  {
    id: 269, title: "Panduan Riset & Penulisan Skripsi Era AI", author: "Prof. Dr. Sugiyono",
    category: "Pendidikan & Referensi", subcategory: "Metodologi Riset",
    publisher: "Alfabeta", year: 2026, isbn: "978-602-289-710-1", pages: 328,
    price: 122000, discountPrice: null, stock: 24, soldCount: 310, addedDate: "2026-12-03",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Pedoman etika akademik, penyusunan tinjauan pustaka sistematis, pengolahan data statistik, dan verifikasi sitasi ilmiah untuk mahasiswa."
  },
  {
    id: 270, title: "The Forty Rules of Love", author: "Elif Shafak",
    category: "Agama & Spiritualitas", subcategory: "Refleksi Hati",
    publisher: "Bentang Pustaka", year: 2026, isbn: "978-623-186-312-6", pages: 536,
    price: 135000, discountPrice: 114750, stock: 24, soldCount: 510, addedDate: "2026-12-04",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Pertemuan spiritual antara penyair Jalaluddin Rumi dan Syams dari Tabriz yang mengajarkan empat puluh kaidah cinta kasih dan ketulusan hati."
  },
  {
    id: 271, title: "Jejak Maritim Nusantara: Sriwijaya hingga Majapahit", author: "Prof. Dr. Susanto Zuhdi",
    category: "Sejarah & Biografi", subcategory: "Sejarah Nusantara",
    publisher: "Penerbit Buku Kompas", year: 2026, isbn: "978-623-346-980-7", pages: 384,
    price: 142000, discountPrice: null, stock: 24, soldCount: 275, addedDate: "2026-12-03",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Rekonstruksi sejarah kejayaan pelayaran, diplomasi pelabuhan, dan jaringan perdagangan rempah kerajaan maritim di Kepulauan Nusantara."
  },
  {
    id: 272, title: "Spy x Family Vol. 13 (Edisi Khusus)", author: "Tatsuya Endo",
    category: "Komik & Manga", subcategory: "Komedi & Keluarga",
    publisher: "Elex Media Komputindo", year: 2026, isbn: "978-623-00-6210-0", pages: 208,
    price: 55000, discountPrice: null, stock: 24, soldCount: 680, addedDate: "2026-12-04",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Misi baru keluarga Forger di Akademi Eden dan rahasia masa lalu Twilight yang menguji kekompakan Loid, Yor, dan Anya."
  },
  {
    id: 273, title: "Petualangan Rubah Kecil di Hutan Hujan", author: "Clara Ng",
    category: "Buku Anak", subcategory: "Dongeng & Fabel",
    publisher: "Bhuana Ilmu Populer", year: 2026, isbn: "978-623-04-1688-3", pages: 96,
    price: 84000, discountPrice: null, stock: 24, soldCount: 260, addedDate: "2026-12-03",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Kisah dongeng anak penuh ilustrasi tentang keberanian, persahabatan satwa hutan tropis Indonesia, dan kepedulian terhadap alam."
  },
  {
    id: 274, title: "Outliers: The Story of Success", author: "Malcolm Gladwell",
    category: "Sains & Teknologi", subcategory: "Sains Populer",
    publisher: "Gramedia Pustaka Utama", year: 2026, isbn: "978-602-06-6501-6", pages: 344,
    price: 118000, discountPrice: 100300, stock: 24, soldCount: 440, addedDate: "2026-12-04",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Analisis sosiologis dan sains perilaku tentang aturan 10.000 jam, latar budaya, dan faktor tak terduga di balik keberhasilan tokoh-tokoh besar."
  },
  {
    id: 275, title: "The Inner Sun: Ilustrasi & Refleksi Kreatif", author: "Aris Thorne",
    category: "Seni & Kreativitas", subcategory: "Ilustrasi",
    publisher: "Grasindo", year: 2026, isbn: "978-602-05-3340-6", pages: 228,
    price: 109000, discountPrice: null, stock: 24, soldCount: 240, addedDate: "2026-12-03",
    image: "auto", isFeatured: false, isRecommended: false, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Panduan menumbuhkan kejernihan artistik, merancang buku sketsa harian, dan memadukan seni rupa kontemporer dengan teknik komposisi klasik."
  },
  {
    id: 276, title: "The Anxious Generation", author: "Jonathan Haidt",
    category: "Politik & Sosial", subcategory: "Filsafat Sosial",
    publisher: "Kepustakaan Populer Gramedia", year: 2026, isbn: "978-602-481-940-8", pages: 420,
    price: 148000, discountPrice: 125800, stock: 24, soldCount: 530, addedDate: "2026-12-04",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Riset sosial mengenai pergeseran masa kanak-kanak berbasis bermain ke kehidupan berbasis ponsel pintar serta dampaknya bagi kesehatan mental generasi muda."
  },
  // --- Tambahan 8 Buku Sesuai Koleksi Sampul di assets/books ---
  {
    id: 277, title: "Dompet Ayah Sepatu Ibu", author: "J.S. Khairen",
    category: "Novel", subcategory: "Fiksi Keluarga",
    publisher: "Grasindo", year: 2023, isbn: "978-602-05-3056-7", pages: 214,
    price: 92000, discountPrice: 78200, stock: 34, soldCount: 2840, addedDate: "2026-12-04",
    image: "assets/books/dompet-ayah-sepatu-ibu.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Kisah mengharukan tentang perjuangan Asrul dan Zenna di kaki Gunung Marapi-Singgalang yang berbekal doa orang tua, kerja keras, dan harga diri dalam mengejar masa depan."
  },
  {
    id: 278, title: "Supernova: Ksatria, Putri, dan Bintang Jatuh", author: "Dee Lestari",
    category: "Fiksi & Sastra", subcategory: "Sastra Indonesia",
    publisher: "Bentang Pustaka", year: 2022, isbn: "978-602-291-810-3", pages: 312,
    price: 108000, discountPrice: null, stock: 25, soldCount: 2650, addedDate: "2026-12-03",
    image: "assets/books/kesatria-Putri-dan-Bintang-Jatuh.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Roman pembuka seri Supernova yang mempertemukan sains fisika, filsafat, dan kisah cinta rumit antara Reuben, Dimas, Ferre, Rana, dan Diva."
  },
  {
    id: 279, title: "Konspirasi Alam Semesta", author: "Fiersa Besari",
    category: "Novel", subcategory: "Romansa & Musik",
    publisher: "Mediakita", year: 2021, isbn: "978-979-794-535-0", pages: 244,
    price: 88000, discountPrice: 74800, stock: 31, soldCount: 2490, addedDate: "2026-12-02",
    image: "assets/books/konspirasi-alam-semesta.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Pertemuan tidak terduga antara Juang Astrajingga dan Ana Tidae yang membawa perjalanan rasa, perjuangan hidup, dan album musik bertema kisah mereka."
  },
  {
    id: 280, title: "Orang-Orang Biasa", author: "Andrea Hirata",
    category: "Novel", subcategory: "Drama & Satir",
    publisher: "Bentang Pustaka", year: 2022, isbn: "978-602-291-524-9", pages: 264,
    price: 94000, discountPrice: null, stock: 27, soldCount: 2180, addedDate: "2026-12-01",
    image: "assets/books/orang-orang-biasa.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Cerita hangat nan jenaka tentang sepuluh sahabat sederhana yang merencanakan aksi nekat demi membiayai kuliah anak mereka di fakultas kedokteran."
  },
  {
    id: 281, title: "Rapijali 1: Mencari", author: "Dee Lestari",
    category: "Novel", subcategory: "Young Adult & Musik",
    publisher: "Bentang Pustaka", year: 2021, isbn: "978-602-291-770-0", pages: 368,
    price: 112000, discountPrice: 95200, stock: 28, soldCount: 1960, addedDate: "2026-11-30",
    image: "assets/books/rapijali-mencari.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Ping, gadis berbakat musik dari Pantai Batu Karas, harus beradaptasi dengan kehidupan ibu kota sekaligus mencari jati diri dan nada sejatinya."
  },
  {
    id: 282, title: "Seporsi Mie Ayam Sebelum Mati", author: "Brian Khrisna",
    category: "Fiksi & Sastra", subcategory: "Fiksi Kontemporer",
    publisher: "Grasindo", year: 2025, isbn: "978-602-05-3182-3", pages: 224,
    price: 96000, discountPrice: null, stock: 40, soldCount: 3120, addedDate: "2026-12-04",
    image: "assets/books/seporsi-mie-ayam-sebelum-mati.jpg", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Kisah Ale yang kehilangan semangat hidup hingga memutuskan menyantap seporsi mie ayam sebagai keinginan terakhir, sebelum kejadian-kejadian kecil mengubah hatinya."
  },
  {
    id: 283, title: "The Catcher in the Rye", author: "J.D. Salinger",
    category: "Fiksi & Sastra", subcategory: "Klasik Dunia",
    publisher: "Banana", year: 2022, isbn: "978-979-1079-58-7", pages: 277,
    price: 105000, discountPrice: null, stock: 22, soldCount: 1740, addedDate: "2026-11-28",
    image: "assets/books/the-catcher-in-the-rye.jpg", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Karya klasik sastra modern tentang pengembaraan tiga hari Holden Caulfield di New York yang memotret kegelisahan remaja dan pencarian ketulusan."
  },
  {
    id: 284, title: "The Girl on the Train", author: "Paula Hawkins",
    category: "Novel", subcategory: "Misteri & Thriller",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-602-03-2899-7", pages: 416,
    price: 118000, discountPrice: 100300, stock: 26, soldCount: 2340, addedDate: "2026-11-29",
    image: "assets/books/the-girl-on-the-train.jpg", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Novel thriller psikologis tentang Rachel yang setiap pagi menatap kehidupan pasangan sempurna dari jendela kereta komuter, hingga suatu hari ia menyaksikan sesuatu yang mengejutkan."
  },
  {
    id: 285, title: "Be My Cupcakes", author: "Anggita Eka Putri Aulia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Loveable", year: 2022, isbn: "978-623-310-066-3", pages: 280,
    price: 99000, discountPrice: 84150, stock: 34, soldCount: 4120, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Kisah Olive Eravellin (23), penjaga toko kue keluarga sekaligus fangirl berat band The Osward dan gitarisnya, Gavin. Setelah gagal mendapat tiket konser dan memergoki kekasihnya Marvin berselingkuh, curhatan Olive di Twitter justru terbaca oleh Gavin dan memicu hubungan backstreet penuh lika-liku."
  },
  {
    id: 286, title: "3726 MDPL", author: "Nurwina Sari",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Romancious", year: 2024, isbn: "978-623-310-214-8", pages: 288,
    price: 99000, discountPrice: 89100, stock: 38, soldCount: 5480, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Berlatar pendakian Gunung Rinjani setinggi 3.726 meter, kisah romansa dewasa muda antara Rangga Raja dan Andini Hangura ini meramu ambisi, luka masa lalu, dan kehangatan cinta di tengah kabut pegunungan."
  },
  {
    id: 287, title: "Malioboro at Midnight", author: "Skysphire",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2023, isbn: "978-602-220-489-3", pages: 344,
    price: 99000, discountPrice: 84150, stock: 30, soldCount: 4890, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Berlatar malam-malam syahdu Yogyakarta, novel adaptasi AU ini mengikuti pertemuan Malioboro Hartigan dan Serana Nigitha yang sama-sama memendam kesepian, menyembuhkan patah hati di sudut kota penuh kenangan."
  },
  {
    id: 288, title: "Dikta & Hukum", author: "Dhia'an Farah",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Asoka Aksara x Loveable", year: 2021, isbn: "978-623-310-018-2", pages: 388,
    price: 99000, discountPrice: null, stock: 28, soldCount: 6210, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Adaptasi AU Twitter fenomenal tentang Dikta, mahasiswa hukum tingkat akhir yang cerdas dan disiplin, serta Nadhira, siswi kelas 12 yang ceroboh. Di balik perjodohan keluarga mereka, Dikta menyimpan rahasia penyakit berat dan daftar keinginan terakhir."
  },
  {
    id: 289, title: "Eccedentesiast", author: "ItaKrn",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad", year: 2022, isbn: "978-623-984-112-6", pages: 340,
    price: 99000, discountPrice: 89100, stock: 26, soldCount: 4320, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Canva Narendra, anggota geng Diamond, terus belajar keras demi meraih kasih sayang kedua orang tuanya sambil menyembunyikan sakit gagal ginjal kronis, ditemani oleh Aily yang selalu menjadi rumah baginya."
  },
  {
    id: 290, title: "Dia Angkasa", author: "Nurwina Sari",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Romancious", year: 2021, isbn: "978-623-310-035-9", pages: 412,
    price: 105000, discountPrice: null, stock: 32, soldCount: 5190, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Angkasa Naufal Merapi dikenal sebagai ketua perkumpulan SATROVA yang disegani di SMA Andromeda, hingga kehadiran Aurelani Aurora—gadis berbandana biru yang keras kepala—perlahan mengubah dunianya."
  },
  {
    id: 291, title: "Azzamine", author: "Sophie Aulia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2022, isbn: "978-602-220-452-7", pages: 368,
    price: 99000, discountPrice: 84150, stock: 29, soldCount: 4760, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Haura Jasmine yang tomboy dan telah menjalin hubungan dengan Deka mendadak dihadapkan pada perjodohan bersama Raden Azzam Al-Baihaqi, seorang hafiz lulusan Al-Azhar Kairo yang lembut dan sabar."
  },
  {
    id: 292, title: "Hello, Cello", author: "Nadia Ristivani",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2022, isbn: "978-602-220-467-1", pages: 320,
    price: 95000, discountPrice: null, stock: 25, soldCount: 3890, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Komedi romantis tentang Helga, penulis dengan trauma masa lalu, yang tak sengaja berkenalan dengan mahasiswa populer bernama Marcello (Cello) berawal dari sebuah pesan salah kirim."
  },
  {
    id: 293, title: "Hilmy Milan", author: "Nadia Ristivani",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2021, isbn: "978-602-220-421-3", pages: 312,
    price: 95000, discountPrice: 80750, stock: 24, soldCount: 3640, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Hilmy Ram Fahreza yang jenaka dan penuh percaya diri berjuang meluluhkan hati Milan Alessandra Camarro, mahasiswi cerdas dari keluarga mapan yang sulit didekati."
  },
  {
    id: 294, title: "Bandung After Rain", author: "Wulan Nur Amalia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Black Swan Books", year: 2024, isbn: "978-623-819-042-7", pages: 304,
    price: 99000, discountPrice: null, stock: 31, soldCount: 4050, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Di tengah rintik hujan Bandung, Hemachandra (Hema) dan Rania Azalea (Ra) harus menerima kenyataan berpisah menjelang hari jadi ketujuh mereka—sebuah kisah hangat tentang rindu, penerimaan, dan kota kenangan."
  },
  {
    id: 295, title: "00.00", author: "Ameylia Falensia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Loveable", year: 2021, isbn: "978-623-310-301-5", pages: 364,
    price: 109000, discountPrice: 92650, stock: 28, soldCount: 680, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Novel adaptasi AU tentang Lengkara Putri Langit (Kara) yang berjuang menghadapi perlakuan dingin saudara tirinya, Nilam, sembari menemukan perlindungan tulus dari Masnaka Restu Putra (Naka)."
  },
  {
    id: 296, title: "Areksa", author: "ItaKrn",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad", year: 2021, isbn: "978-623-984-215-4", pages: 356,
    price: 105000, discountPrice: null, stock: 26, soldCount: 540, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Mengisahkan Areksa Dirgantara, ketua OSIS sekaligus wakil ketua geng Diamond di SMA Taruna Bakti, dan sahabat kecilnya Ilona (Ona) yang menavigasi luka keluarga serta perbedaan keyakinan."
  },
  {
    id: 297, title: "Angkasa dan 56 Hari", author: "Destashya WDP",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad", year: 2022, isbn: "978-623-984-239-0", pages: 336,
    price: 99000, discountPrice: 84150, stock: 30, soldCount: 495, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kisah Nadine Jedvanna dan sahabat masa kecilnya Angkasa Dirgantara yang menyatakan cinta setelah 15 tahun bersama, namun menghilang dua tahun dan kembali membawa kenyataan baru bersama kembarannya."
  },
  {
    id: 298, title: "Alster Lake", author: "Auryn Vientania",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2022, isbn: "978-602-220-519-7", pages: 348,
    price: 108000, discountPrice: null, stock: 25, soldCount: 510, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Alea Khiar tak sengaja meninggalkan buku Alster Lake miliknya di perpustakaan, yang justru ditemukan dan dikembalikan langsung oleh sang penulis, Dean Bjorn—membuka persahabatan hangat lintas budaya Jerman."
  },
  {
    id: 299, title: "Untitled", author: "Dhiya Azkia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bumifiksi", year: 2023, isbn: "978-623-851-094-2", pages: 328,
    price: 99000, discountPrice: 84150, stock: 29, soldCount: 620, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Adaptasi AU populer karya @jeonavia tentang dinamika persahabatan, rahasia masa remaja, dan romansa manis-getir para siswa di SMA Bahureksa."
  },
  {
    id: 300, title: "Iyan Bukan Anak Tengah", author: "Armaraher",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Penerbit Akad", year: 2023, isbn: "978-623-984-261-1", pages: 316,
    price: 99000, discountPrice: null, stock: 31, soldCount: 575, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Novel adaptasi AU yang menguras emosi tentang posisi anak tengah dalam keluarga, pergulatan batin mencari pengakuan, dan proses memaafkan luka di rumah sendiri."
  },
  {
    id: 301, title: "Mahika", author: "Aya",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Nexterday Publisher", year: 2023, isbn: "978-623-890-118-3", pages: 332,
    price: 104000, discountPrice: null, stock: 27, soldCount: 460, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah adaptasi AU penuh ketegangan emosional tentang cinta segitiga antara Aksara Mahari, Deehan Dhaninjaya, dan Sadhara Dhaneswari yang harus memilih antara kesetiaan dan kata hati."
  },
  {
    id: 302, title: "2,578.0 KM", author: "Ayu Nugraheni",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Loveable", year: 2023, isbn: "978-623-310-142-4", pages: 312,
    price: 99000, discountPrice: 84150, stock: 28, soldCount: 3420, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kisah Juni yang tetap nekat berangkat solo traveling ke Eropa setelah putus cinta tepat sepekan sebelum keberangkatan, lalu bertemu Elio—pria yang menemukan jurnal perjalanannya dan menemani proses penyembuhan hatinya."
  },
  {
    id: 303, title: "We Shouldn't Be Like This", author: "Aqiela",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2023, isbn: "978-602-220-498-5", pages: 336,
    price: 99000, discountPrice: null, stock: 25, soldCount: 2980, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Berawal dari insiden atribut OSPEK mahasiswa baru yang tertinggal, Ghyani Asmaeera terus dipertemukan oleh kebetulan-kebetulan hangat bersama Dwiki Ersya di Semarang—membuka dinamika kedekatan yang manis sekaligus penuh keraguan."
  },
  {
    id: 304, title: "Dreamcatcher", author: "Nabila Rutami",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2023, isbn: "978-602-220-505-0", pages: 324,
    price: 99000, discountPrice: 89100, stock: 24, soldCount: 2740, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Separuh hidup Ila dihabiskan bersama Tanaya Respati Adinugroho (Tresa) dari sahabat menjadi pasangan suami istri, namun di luar harapan mereka justru harus berhadapan dengan kenyataan berpisah di depan hakim."
  },
  {
    id: 305, title: "Mariposa", author: "Luluk HF",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Coconut Books", year: 2018, isbn: "978-602-5508-61-5", pages: 482,
    price: 99000, discountPrice: 84150, stock: 42, soldCount: 7850, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Natasha Kay Loovi (Acha), gadis cantik nan cerdas, berjuang gigih meluluhkan hati Iqbal Guanna Freedman yang dingin seperti es—bagaikan mengejar kupu-kupu (mariposa) yang selalu menghindar saat didekati."
  },
  {
    id: 306, title: "Antares", author: "Rweinda",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Coconut Books", year: 2020, isbn: "978-623-7439-52-3", pages: 372,
    price: 99000, discountPrice: null, stock: 36, soldCount: 6410, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Antares Sebastian Aldevaro, ketua geng motor Calderioz yang disegani di SMA Erlangga, harus berurusan dengan Zeanne Queensha Bratadikara (Zea)—siswi pindahan pemberani yang diam-diam menyimpan misi rahasia."
  },
  {
    id: 307, title: "Galaksi", author: "Poppi Pertiwi",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Coconut Books", year: 2018, isbn: "978-602-5508-22-6", pages: 484,
    price: 99000, discountPrice: 84150, stock: 34, soldCount: 5920, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Galaksi Aldebaran, pemimpin geng Ravispa yang dikenal keras di SMA Ganesha, dipertemukan dengan Kejora, siswi Paskibra berpendirian teguh yang berani menentangnya dan mewarnai masa putih abu-abu penuh konflik."
  },
  {
    id: 308, title: "Septihan", author: "Poppi Pertiwi",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Coconut Books", year: 2020, isbn: "978-623-7439-29-5", pages: 468,
    price: 99000, discountPrice: null, stock: 30, soldCount: 5110, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah Septian Aidan Nugroho, siswa berprestasi yang pendiam dan misterius, ketika didekati Jihan Halana yang ekspresif. Untuk menjawab perasaan Jihan, Septian mengajukan satu syarat berat: meraih peringkat pertama."
  },
  {
    id: 309, title: "Mozachiko", author: "Poppi Pertiwi",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Loveable", year: 2019, isbn: "978-602-5406-94-2", pages: 380,
    price: 95000, discountPrice: 80750, stock: 29, soldCount: 4670, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Moza yang ceria dan pantang menyerah nekat menantang Chiko, cowok paling keras kepala di SMA Rajawali, untuk berpacaran sebulan—tanpa menyangka Chiko justru menyimpan rasa kepada Nency, adik tirinya sendiri."
  },
  {
    id: 310, title: "Teluk Alaska", author: "Eka Aryani",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Coconut Books", year: 2019, isbn: "978-602-5508-95-0", pages: 408,
    price: 99000, discountPrice: null, stock: 33, soldCount: 5340, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Anastasia Mysha (Ana), siswi pendiam korban perundungan, kembali bertemu sahabat masa kecilnya Alister Raygan yang kini berubah menjadi sosok kasar—ibarat pertemuan dua lautan di Teluk Alaska yang sulit menyatu."
  },
  {
    id: 311, title: "Argantara", author: "Falistiyana",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Penerbit Galaxy", year: 2021, isbn: "978-623-959-142-7", pages: 364,
    price: 99000, discountPrice: 84150, stock: 28, soldCount: 4820, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Demi memenuhi wasiat keluarga, Argantara Reynad sang ketua geng motor Agberos terpaksa menjalani pernikahan dini dengan Syera Jehani, mantan wakil ketua OSIS yang disiplin dan tak pernah akur dengannya."
  },
  {
    id: 312, title: "Samuel", author: "ItaKrn",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Akad", year: 2021, isbn: "978-623-956-884-9", pages: 388,
    price: 99000, discountPrice: null, stock: 31, soldCount: 4590, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Samuel Erlangga, ketua geng motor Diamond yang tegas, menerima perjodohan masa kecil dengan Azura sembari berjuang melindungi Azura dari ancaman musuh bisnis keluarga dan berdamai dengan trauma masa lalu."
  },
  {
    id: 313, title: "A+", author: "Ananda Putri",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Loveable x Romancious", year: 2021, isbn: "978-623-310-004-5", pages: 392,
    price: 99000, discountPrice: 89100, stock: 27, soldCount: 4180, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Di sekolah elit SMA Bina Indonesia dengan sistem peringkat paralel yang kejam, siswi pindahan Kalypso Dirgantari (Kai) bergabung bersama empat siswa jenius untuk membongkar rahasia kelam di balik sistem sekolah mereka."
  },
  {
    id: 314, title: "Kata", author: "Rintik Sedu",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "GagasMedia", year: 2018, isbn: "978-979-780-932-4", pages: 396,
    price: 99000, discountPrice: 84150, stock: 35, soldCount: 6890, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Binta Dineschara hidup di antara dua pilihan: Biru yang meninggalkan kenangan mendalam di Banda Neira, dan Nugraha yang sabar menawarkan masa depan—hingga keduanya harus belajar berdamai dengan kata yang tak terucap."
  },
  {
    id: 315, title: "Geez & Ann", author: "Rintik Sedu",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "GagasMedia", year: 2017, isbn: "978-979-780-909-6", pages: 268,
    price: 88000, discountPrice: null, stock: 32, soldCount: 6150, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Perjalanan cinta Keana Amanda (Ann) yang mendambakan kepastian bersama Gazza Cahyadi (Geez) yang misterius, diuji jarak Jakarta–Berlin, rahasia, serta proses pendewasaan diri untuk merelakan mimpi."
  },
  {
    id: 316, title: "Dear Nathan", author: "Erisca Febriani",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Best Media", year: 2016, isbn: "978-602-6940-14-8", pages: 528,
    price: 99000, discountPrice: 84150, stock: 38, soldCount: 7420, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Pertemuan tak terduga di gerbang belakang sekolah mendekatkan Salma Alvira, siswi pindahan teladan, dengan Nathan yang hobi membuat ulah—mengawali kisah cinta remaja yang saling menguatkan dan mengubah satu sama lain."
  },
  {
    id: 317, title: "Kisah untuk Geri", author: "Erisca Febriani",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "KataDepan", year: 2019, isbn: "978-623-7567-00-4", pages: 388,
    price: 99000, discountPrice: null, stock: 26, soldCount: 4410, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Ketika keluarganya mendadak bangkrut, Dinda Kamalia meminta Geri Alfian Putra—cowok pembuat onar yang membencinya—untuk pura-pura berpacaran, memicu hubungan kontrak yang berubah menjadi kisah penuh rasa dan luka."
  },
  {
    id: 318, title: "172 Days", author: "Nadzira Shafa",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Motivaksi Inspira", year: 2022, isbn: "978-623-982-471-6", pages: 256,
    price: 95000, discountPrice: 80750, stock: 40, soldCount: 6950, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Diangkat dari kisah nyata Nadzira Shafa bersama mendiang Ameer Azzikra: tentang perjalanan hijrah, pertemuan lewat ta'aruf, hingga kenangan 172 hari pernikahan penuh cinta sebelum takdir memisahkan keduanya."
  },
  {
    id: 319, title: "Claires", author: "Valerie Patkar",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Bhuana Sastra", year: 2018, isbn: "978-602-455-511-5", pages: 344,
    price: 98000, discountPrice: null, stock: 24, soldCount: 3820, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Claire Paveitria yang kesepian ditinggal kekasihnya Kai Deverra berkarier di Inggris tanpa sengaja berkenalan dengan Ares Nota di Bali—menghadirkan dilema kesetiaan dan konflik cinta segitiga yang tajam."
  },
  {
    id: 320, title: "Nonversation", author: "Valerie Patkar",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Bhuana Sastra", year: 2019, isbn: "978-623-216-481-9", pages: 356,
    price: 99000, discountPrice: 84150, stock: 26, soldCount: 4190, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Persahabatan 12 tahun antara Audirga (Dirga) dan Theala Radista Queensy (Thea) diuji oleh cinta yang terpendam, luka masa lalu keluarga, serta ketakutan mengungkapkan isi hati yang sesungguhnya."
  },
  {
    id: 321, title: "Luka Cita", author: "Valerie Patkar",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Bhuana Sastra", year: 2021, isbn: "978-623-04-0456-6", pages: 412,
    price: 108000, discountPrice: 91800, stock: 29, soldCount: 4510, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Pertemuan Javier Killian Sjahlendra, pendiri startup kreatif yang idealis, dan Utara Paramayoga (Tara), mantan atlet catur nasional yang mundur setelah 14 tahun berjuang—tentang para pemimpi yang belajar memaafkan cita-cita."
  },
  {
    id: 322, title: "Midnight Diaries", author: "Skysphire",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2024, isbn: "978-602-220-528-9", pages: 272,
    price: 99000, discountPrice: 84150, stock: 36, soldCount: 4720, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Bagian dari semesta Malioboro at Midnight berformat diari berilustrasi yang merangkum kisah Malioboro Hartigan dalam tiga fase hidup: masa lalunya bersama Zara, pertemuannya dengan Serana Nighita, hingga saat mereka resmi bersama."
  },
  {
    id: 323, title: "My Youth", author: "Giantara Alam",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2023, isbn: "978-602-220-501-2", pages: 332,
    price: 99000, discountPrice: null, stock: 28, soldCount: 3380, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Mengisahkan Clara yang tertutup dan penuh keraguan bertemu dengan Kala di kegiatan pengenalan kampus FISIP UI. Lewat obrolan pukul tiga pagi dan rasa nyaman di tengah keheningan, keduanya belajar tentang keberanian dan persahabatan."
  },
  {
    id: 324, title: "The Plot is Ours", author: "Annelie",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Penerbit Jingga", year: 2023, isbn: "978-623-984-198-0", pages: 308,
    price: 99000, discountPrice: 89100, stock: 25, soldCount: 2910, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Maaresha Arumi memilih taman bermain anak untuk menandatangani novel keenamnya di tengah kejenuhan menulis di Jakarta—membawanya pada perjalanan menemukan kembali cinta yang sederhana serta gairah merajut kata."
  },
  {
    id: 325, title: "Laskar & Jingga", author: "Tresia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Coconut Books", year: 2022, isbn: "978-623-7439-88-2", pages: 344,
    price: 99000, discountPrice: null, stock: 30, soldCount: 3850, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Hari-hari kelam Jingga perlahan memudar saat semesta mempertemukannya dengan Laskar. Namun takdir memaksa langkah mereka terpisah jarak dan rindu, menguji keyakinan keduanya untuk tetap saling menjaga mimpi."
  },
  {
    id: 326, title: "Home Sweet Loan", author: "Almira Bastari",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-602-06-5880-3", pages: 312,
    price: 95000, discountPrice: 80750, stock: 45, soldCount: 8420, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kisah Kaluna, pekerja muda generasi sandwich yang berjuang menabung demi membeli rumah impian di tengah tuntutan keluarga besar dan realitas biaya hidup ibu kota—novel urban yang viral di BookTok karena sangat dekat dengan keseharian pekerja muda."
  },
  {
    id: 327, title: "Ganjil Genap", author: "Almira Bastari",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2020, isbn: "978-602-06-3890-4", pages: 344,
    price: 95000, discountPrice: null, stock: 32, soldCount: 5640, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Gala diputus sepihak setelah 13 tahun berpacaran tepat ketika adiknya hendak menikah. Bersama tiga sahabatnya—Nandi, Sydney, dan Detira—Gala menyusun strategi pencarian jodoh kocak sekaligus realistis di tengah hiruk-pikuk Jakarta."
  },
  {
    id: 328, title: "23:59", author: "Brian Khrisna",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Mediakita", year: 2023, isbn: "978-979-794-662-3", pages: 320,
    price: 99000, discountPrice: 84150, stock: 38, soldCount: 6290, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Ami berusaha bangkit setelah diputuskan tanpa penjelasan oleh Raga, cinta pertamanya. Saat ia mencoba menerima pinangan Aransyah, rahasia yang disimpan Athif perlahan terkuak dan memaksa Ami berdamai dengan masa lalu."
  },
  {
    id: 329, title: "Merayakan Kehilangan", author: "Brian Khrisna",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Mediakita", year: 2016, isbn: "978-979-794-521-3", pages: 212,
    price: 78000, discountPrice: null, stock: 29, soldCount: 4950, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan prosa, sajak, dan refleksi patah hati yang mengajak pembaca memeluk rasa kehilangan alih-alih menyangkalnya, hingga siap kembali berdamai dengan keadaan dan membuka lembaran baru."
  },
  {
    id: 330, title: "Kami (Bukan) Sarjana Kertas", author: "J.S. Khairen",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Bukune", year: 2019, isbn: "978-602-220-310-0", pages: 356,
    price: 99000, discountPrice: 84150, stock: 35, soldCount: 6780, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Sekelompok mahasiswa di kampus swasta fiktif UDEL menjalani kelas konseling yang menggugat makna sejati sebuah ijazah—membuktikan bahwa mimpi, bakat, dan nilai diri tidak melulu diukur dari selembar kertas sarjana."
  },
  {
    id: 331, title: "Melangkah", author: "J.S. Khairen",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Grasindo", year: 2020, isbn: "978-602-05-2331-6", pages: 368,
    price: 98000, discountPrice: null, stock: 30, soldCount: 5410, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Novel petualangan bernuansa budaya Nusantara yang memadukan kisah empat sahabat dalam perjalanan melintasi ruang waktu dan misteri leluhur, penuh pesan tentang keberanian menghadapi ketakutan."
  },
  {
    id: 332, title: "Serangkai", author: "Valerie Patkar",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Bhuana Ilmu Populer", year: 2021, isbn: "978-623-04-0623-2", pages: 384,
    price: 105000, discountPrice: 89250, stock: 31, soldCount: 4870, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Pembalap F1 asal Indonesia, Kai Deverra, bertemu Karina Maladivas (Divas), petugas medis di sirkuit Zandvoort Belanda—dua jiwa yang sama-sama memikul duka dan belajar merayakan kesedihan bersama."
  },
  {
    id: 333, title: "The Architecture of Love", author: "Ika Natassa",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2016, isbn: "978-602-03-2926-0", pages: 304,
    price: 99000, discountPrice: 84150, stock: 34, soldCount: 7190, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Raia Risjad, penulis yang mengalami writer's block usai bercerai, terbang ke New York dan bertemu River, arsitek misterius gemar membuat sketsa. Menjelajahi sudut kota bersama membuat keduanya menghadapi luka kehilangan masa lalu."
  },
  {
    id: 334, title: "Tukar Takdir", author: "Valiant Budi",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2019, isbn: "978-602-06-3120-2", pages: 208,
    price: 75000, discountPrice: null, stock: 28, soldCount: 4320, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan 12 kisah tentang pertemuan tak terduga dengan nasib, tragedi penerbangan, pilihan hidup dilematis, dan ketakutan terbesar manusia—karya refleksi takdir yang hangat dibicarakan di BookTok Indonesia."
  },
  {
    id: 335, title: "Tentang Kamu", author: "Tere Liye",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Republika Penerbit", year: 2016, isbn: "978-602-0822-34-1", pages: 524,
    price: 99000, discountPrice: 84150, stock: 40, soldCount: 8910, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Pengacara muda Zaman Zulkarnaen menelusuri jejak masa lalu Sri Ningsih dari Pulau Bungin, Surakarta, London, hingga Paris demi menemukan ahli waris harta bernilai fantastis—mengungkap kisah keteguhan dan kesabaran luar biasa."
  },
  {
    id: 336, title: "Milea: Suara dari Dilan", author: "Pidi Baiq",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Pastel Books", year: 2016, isbn: "978-602-7870-99-4", pages: 360,
    price: 89000, discountPrice: null, stock: 36, soldCount: 7650, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Penutup trilogi Dilan yang dituturkan langsung dari sudut pandang Dilan, menjawab alasan di balik sikapnya selama kisah cinta SMA Bandung era 90-an bersama Milea hingga konflik perpisahan mereka."
  },
  {
    id: 337, title: "SagaraS", author: "Tere Liye",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "PT Sabak Grip Nusantara", year: 2022, isbn: "978-623-972-626-3", pages: 384,
    price: 99000, discountPrice: 89100, stock: 33, soldCount: 6520, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Buku ke-13 Serial Bumi yang menjawab misteri terbesar asal-usul orang tua Ali. Bersama Raib, Seli, dan Master B, Ali menembus tembok kokoh Klan SagaraS demi membuka rahasia keluarganya."
  },
  {
    id: 338, title: "Pareidolia", author: "Tere Liye",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Sabak Grip Nusantara", year: 2026, isbn: "978-623-889-102-4", pages: 416,
    price: 109000, discountPrice: 92650, stock: 36, soldCount: 3890, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Novel terbaru Tere Liye tahun 2026 yang mengajak pembaca merenungkan arti kehidupan, perjuangan, kesuksesan, serta keteguhan manusia dalam menghadapi berbagai kemungkinan takdir."
  },
  {
    id: 339, title: "Rumah: Sebuah Novel", author: "J.S. Khairen",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Elex Media Komputindo", year: 2026, isbn: "978-623-00-6941-2", pages: 336,
    price: 99000, discountPrice: null, stock: 34, soldCount: 3450, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Berkisah tentang Ria (27), seorang luxury travel planner yang mampu berkeliling dunia dan membeli apa saja, namun tak pernah menemukan tempat pulang—sebuah perjalanan batin memaknai kembali arti rumah dan keluarga."
  },
  {
    id: 340, title: "Setelah Melompat Aku Ingin Hidup", author: "Brian Khrisna",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Grasindo", year: 2026, isbn: "978-602-05-3214-1", pages: 312,
    price: 99000, discountPrice: 84150, stock: 38, soldCount: 4120, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Mori, pencabut nyawa yang telah bertugas 999 tahun, mendadak tergugah saat menjemput seseorang yang melompat dari atap gedung 215 meter namun masih menginginkan kesempatan hidup di detik terakhir—mengubah cara pandang Mori terhadap makna hidup."
  },
  {
    id: 341, title: "Langit Mengambil", author: "Ika Natassa",
    category: "Novel", subcategory: "Viral Instagram & Bookstagram",
    publisher: "Gramedia Pustaka Utama", year: 2026, isbn: "978-602-06-7821-4", pages: 328,
    price: 105000, discountPrice: null, stock: 32, soldCount: 3680, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Mengikuti jurnalis lapangan bernama Tara yang mengalami trauma berat usai menjadi korban penganiayaan saat meliput kasus sensitif—menguji keteguhan cinta bersama suaminya, Raka, dan arti bertahan hidup berdampingan dengan luka."
  },
  {
    id: 342, title: "Musim yang Tak Sempat Kita Miliki", author: "Rintik Sedu",
    category: "Novel", subcategory: "Viral Instagram & Bookstagram",
    publisher: "Gramedia Pustaka Utama", year: 2025, isbn: "978-602-06-7498-8", pages: 304,
    price: 99000, discountPrice: 84150, stock: 35, soldCount: 4910, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Rani, editor buku di penghujung usia 20-an, mendapat proyek penulisan bersama perusahaan parfum yang menyeretnya kembali ke kenangan masa lalu dengan Dipta, di tengah kehadiran Surya yang diam-diam setia menantinya."
  },
  {
    id: 343, title: "Maaf Aku Lahir ke Bumi", author: "Marchella FP",
    category: "Pengembangan Diri", subcategory: "Viral Instagram & Bookstagram",
    publisher: "Kepustakaan Populer Gramedia", year: 2025, isbn: "978-623-134-312-7", pages: 196,
    price: 115000, discountPrice: 97750, stock: 30, soldCount: 4230, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Buku bergambar dewasa berpadu prosa, puisi, dan ilustrasi karya Marchella FP yang menyoroti perjalanan batin Nuvola menghadapi budaya people pleaser—merayakan keberanian belajar berkata tidak demi kewarasan diri sendiri."
  },
  {
    id: 344, title: "Ikhlas Penuh Luka", author: "Boy Candra",
    category: "Novel", subcategory: "Viral Instagram & Bookstagram",
    publisher: "Grasindo", year: 2025, isbn: "978-602-05-3152-6", pages: 264,
    price: 89000, discountPrice: null, stock: 28, soldCount: 3740, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Basri Sanjaya terpukul hebat dan diliputi penyesalan setelah kepergian sang ibu, lalu bertemu Genia Putri yang telah lama hidup mandiri—membawa keduanya pada perjalanan emosional untuk saling mengikhlaskan dan berdamai dengan masa lalu."
  },
  {
    id: 345, title: "Bandung Menjelang Pagi", author: "Brian Khrisna",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Mediakita", year: 2024, isbn: "978-979-794-699-9", pages: 324,
    price: 99000, discountPrice: 84150, stock: 34, soldCount: 5380, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Mengikuti Dipha, pekerja serabutan di jalanan Bandung dini hari, yang hidupnya berubah ketika bertemu gadis misterius bernama Vinda—memotret sisi keras sekaligus melankolis Kota Kembang menjelang fajar."
  },
  {
    id: 346, title: "Rumah untuk Alie", author: "Lenn Liu",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "PT Tekad Media Cakrawala", year: 2024, isbn: "978-623-851-045-4", pages: 348,
    price: 99000, discountPrice: 89100, stock: 40, soldCount: 6840, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Alie Ishala Samantha (16) dituduh menjadi penyebab kematian ibunya, membuat ayah dan keempat kakak laki-lakinya menolak kehadirannya. Di tengah luka fisik dan batin, Alie terus mencari arti sebuah rumah yang mau memeluknya."
  },
  {
    id: 347, title: "Bila Esok Ibu Tiada", author: "Nagiga Nur Ayati",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Puspa Swara", year: 2024, isbn: "978-623-216-904-3", pages: 244,
    price: 85000, discountPrice: null, stock: 33, soldCount: 5910, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan kisah keluarga penuh haru tentang pengorbanan tanpa pamrih seorang ibu dan kehampaan mendalam yang dirasakan anak-anaknya ketika kesibukan membuat mereka terlambat meluangkan waktu bersamanya."
  },
  {
    id: 348, title: "Tabi", author: "Marchella FP",
    category: "Novel", subcategory: "Viral Instagram & Bookstagram",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-623-134-105-5", pages: 256,
    price: 99000, discountPrice: 84150, stock: 29, soldCount: 4460, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Pada usia 32 tahun, Tabinda (Tabi) memutuskan berangkat solo traveling ke Jepang menapak tilas karier sang ayah sekaligus menyembuhkan luka patah hati dari masa lalu, luka masa kecil, dan ekspektasi sosial."
  },
  {
    id: 349, title: "Pukul Setengah Lima", author: "Rintik Sedu",
    category: "Novel", subcategory: "Viral Instagram & Bookstagram",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-7112-3", pages: 280,
    price: 95000, discountPrice: null, stock: 31, soldCount: 4780, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Alina yang lelah memikul trauma keluarga tak sengaja berkenalan dengan seorang pria di bus kota tepat pukul setengah lima sore, lalu memperkenalkan diri dengan identitas baru sebagai Marni demi mencicipi kebahagiaan sesaat."
  },
  {
    id: 350, title: "Namaku Alam", author: "Leila S. Chudori",
    category: "Fiksi & Sastra", subcategory: "Viral Instagram & Bookstagram",
    publisher: "Kepustakaan Populer Gramedia", year: 2023, isbn: "978-623-134-063-8", pages: 438,
    price: 125000, discountPrice: 106250, stock: 32, soldCount: 5620, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kelanjutan semesta Pulang dari sudut pandang Segara Alam, putra Hananto Prawiro, yang dikaruniai ingatan fotografis tajam—merekam diskriminasi, pencarian identitas, dan trauma sejarah kelam keluarganya pasca-1965."
  },
  {
    id: 351, title: "Sisi Tergelap Surga", author: "Brian Khrisna",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2023, isbn: "978-602-06-6845-1", pages: 304,
    price: 99000, discountPrice: null, stock: 30, soldCount: 5140, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah slice-of-life yang menyoroti kehidupan warga kampung kumuh pinggiran Jakarta—pemulung, pengamen, dan pekerja malam—yang bertahan hidup di balik wajah keras ibu kota yang sering disebut surga harapan."
  },
  {
    id: 352, title: "01.00", author: "Ameylia Falensia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Loveable", year: 2022, isbn: "978-623-310-089-2", pages: 340,
    price: 99000, discountPrice: 84150, stock: 27, soldCount: 4350, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Sekuel dari novel 00.00 yang mengisahkan Lengkara mencoba bangkit melanjutkan hidup setelah kepergian Masnaka akibat sakit jantung, hingga pertemuannya dengan Sekala perlahan membuka jalan menuju pemulihan luka batin."
  },
  {
    id: 353, title: "Laut Tengah", author: "Berliana Kimberly",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2022, isbn: "978-623-984-134-8", pages: 320,
    price: 99000, discountPrice: null, stock: 29, soldCount: 4680, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Ayla Hagia Sophia (Haia) mengambil keputusan berat menjadi istri kedua Teuku Bhumi Syam demi meraih beasiswa S-2 ke Korea Selatan dan keluar dari tekanan masa lalunya, di tengah hadirnya pemuda Korea bernama Haneul."
  },
  {
    id: 354, title: "Tiga Dalam Kayu", author: "Ziggy Zezsyazeoviennazabrizkie",
    category: "Fiksi & Sastra", subcategory: "Viral Instagram & Bookstagram",
    publisher: "Kepustakaan Populer Gramedia", year: 2022, isbn: "978-602-481-812-8", pages: 224,
    price: 88000, discountPrice: null, stock: 24, soldCount: 3190, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Berlatar masa depan ketika perpustakaan menyerupai pekuburan prahistoris, seorang gadis dan sebelas buku menyingkap kisah-kisah ganjil namun tajam mengenai nasib, luka, dan realitas sosial perempuan serta anak."
  },
  {
    id: 355, title: "Buku Minta Dibanting", author: "Rintik Sedu",
    category: "Pengembangan Diri", subcategory: "Viral Instagram & Bookstagram",
    publisher: "GagasMedia", year: 2020, isbn: "978-979-780-954-6", pages: 176,
    price: 79000, discountPrice: 67150, stock: 30, soldCount: 5210, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Buku nonfiksi berilustrasi karakter ikonik Mblo dan Mblu yang merangkum kutipan, curhatan, dan sindiran jenaka seputar cinta bertepuk sebelah tangan—lengkap dengan halaman yang dirancang untuk disobek sebagai surat."
  },
  {
    id: 356, title: "Hold On, It Hurts (Sad Version)", author: "Noveni Adelia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Kawah Media x Akad", year: 2023, isbn: "978-623-984-165-2", pages: 348,
    price: 99000, discountPrice: 84150, stock: 28, soldCount: 5120, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Versi asli bernuansa angst menguras air mata tentang Anindia, dokter muda yang terjebak perjodohan dingin bersama mantan kekasihnya Laksamana Jeandra Galuhpati di tengah bayang-bayang Karinina."
  },
  {
    id: 357, title: "Hold On, It Hurts (Happy Version)", author: "Noveni Adelia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Kawah Media x Akad", year: 2023, isbn: "978-623-984-166-9", pages: 368,
    price: 105000, discountPrice: null, stock: 32, soldCount: 5640, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Edisi Happy Version dari Hold On, It Hurts yang membedah sisi terdalam keputusan Laksamana Jeandra sekaligus menghadirkan penyelesaian tuntas dan akhir bahagia bagi hubungan Anindia dan Jeandra."
  },
  {
    id: 358, title: "Lotus in the Mud", author: "Annelie",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2023, isbn: "978-623-984-182-9", pages: 324,
    price: 99000, discountPrice: 84150, stock: 30, soldCount: 4480, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Terinspirasi filosofi teratai yang mekar dari lumpur: mengisahkan Audine Prameswari si pemilik toko bunga dan Ocean Abelvan, model populer yang diam-diam bergulat dengan kecemasan—keduanya saling menguatkan dan menyembuhkan luka batin."
  },
  {
    id: 359, title: "Lintang Hukum", author: "Wahyuni Albiy",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Cloudbooks Publishing", year: 2023, isbn: "978-623-851-021-8", pages: 340,
    price: 99000, discountPrice: null, stock: 26, soldCount: 3690, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Rajendral dan Skala yang dulu dekat lewat ekstrakurikuler debat dipertemukan kembali saat sama-sama meraih beasiswa S2 Ilmu Hukum UI, lalu justru berhadapan di ruang sidang sebagai pengacara dan jaksa penuntut umum."
  },
  {
    id: 360, title: "Narasi Perihal Ayah", author: "Jaquenza Eden",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2023, isbn: "978-623-984-191-1", pages: 296,
    price: 95000, discountPrice: 80750, stock: 29, soldCount: 4120, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kisah reflektif Haekal Aditama (Ekal) berusia 12 tahun yang harus menghadapi kehilangan kedua orang tuanya hampir bersamaan, merawat kenangan di kursi bambu tempatnya biasa berbincang bersama sang ayah."
  },
  {
    id: 361, title: "Cake Shop", author: "Nana S.",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Kawah Media", year: 2022, isbn: "978-623-984-121-8", pages: 316,
    price: 99000, discountPrice: null, stock: 31, soldCount: 4530, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Berawal dari akun toko kue palsu milik Zora Marjorie untuk diam-diam memantau gebetannya Marelio Alexander, ia malah berhadapan dengan Ezio Arcello—pembeli pertama toko kue bodong tersebut yang memicu romansa jenaka."
  },
  {
    id: 362, title: "Extra Ordinary (Cake Shop Universe)", author: "Nana S.",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Kawah Media x Akad", year: 2023, isbn: "978-623-984-174-4", pages: 328,
    price: 99000, discountPrice: 84150, stock: 27, soldCount: 3890, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Buku terpisah yang masih berada dalam satu semesta dengan Cake Shop, menghadirkan kelanjutan cerita Zora Marjorie, Ezio Arcello, serta lingkaran pertemanan unik mereka dengan konflik hangat dan menghibur."
  },
  {
    id: 363, title: "Jogja with Bastian", author: "Visya Nabila",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Cloudbooks Publishing", year: 2023, isbn: "978-623-851-011-9", pages: 332,
    price: 99000, discountPrice: null, stock: 28, soldCount: 3740, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Sakura Adrea pindah ke Yogyakarta demi melanjutkan kuliah dan menepi dari trauma keluarga, lalu tinggal di Kost HZ dan bertemu Bastian Emilio—dari pertengkaran sepele hingga rahasia masa lalu keluarga mereka terkuak."
  },
  {
    id: 364, title: "Albiandra: The Untold Story", author: "Michel NF",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Penerbit Tekad", year: 2023, isbn: "978-623-851-031-7", pages: 312,
    price: 99000, discountPrice: 89100, stock: 25, soldCount: 3920, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Spin-off dari kisah Rajawali tentang Neira, gadis bermata biru setenang Kepulauan Banda, yang menemani perjalanan Alifiandra—menyajikan kisah family-angst penuh emosi dan penerimaan takdir."
  },
  {
    id: 365, title: "Sarlita", author: "Rila",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Cloudbooks Publishing", year: 2022, isbn: "978-623-851-005-8", pages: 320,
    price: 95000, discountPrice: null, stock: 24, soldCount: 3410, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Sarlita tumbuh di panti asuhan sembari mendambakan pelukan keluarga. Ketika seorang pria paruh baya mengaku sebagai ayah kandungnya, kepindahan Sarlita justru membuka rahasia besar yang mengubah hidupnya."
  },
  {
    id: 366, title: "Infinity Love", author: "Nindya Ivana",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Coconut Books", year: 2023, isbn: "978-623-7439-95-0", pages: 344,
    price: 99000, discountPrice: 84150, stock: 29, soldCount: 3820, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kepindahan Kalea Melodyva ke Bogor menjadi titik hancurnya hubungan dengan Gahar. Di tengah kerapuhan itu hadir Shaqalla Gymnastiar yang setia menemani, menyeret Kalea pada dilema cinta di antara dua masa."
  },
  {
    id: 367, title: "Rajawali", author: "Michel NF",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Romancious", year: 2022, isbn: "978-623-310-094-6", pages: 360,
    price: 99000, discountPrice: null, stock: 26, soldCount: 4210, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kisah induk dari semesta Albiandra tentang persahabatan tongkrongan motor Rajawali dan cinta segitiga antara Raka, Jeha, dan Bian di tengah konflik kehilangan anggota serta luka masa lalu."
  },
  {
    id: 368, title: "Lara, Luka, Aksara", author: "Noveni Adelia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Kawah Media x Akad", year: 2024, isbn: "978-623-984-205-5", pages: 336,
    price: 99000, discountPrice: 84150, stock: 28, soldCount: 3650, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Aksara Restupati bersumpah tak lagi membuka hati setelah kematian kekasih pertamanya, namun perjodohan dengan Giana Kalara—gadis dengan karakter sangat bertolak belakang—perlahan menguji pertahanan hatinya."
  },
  {
    id: 369, title: "0 MDPL", author: "Nurwina Sari",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Romancious", year: 2025, isbn: "978-623-310-268-1", pages: 304,
    price: 99000, discountPrice: 89100, stock: 34, soldCount: 4610, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Kelanjutan semesta 3726 MDPL tentang perjalanan batin Rangga Raja selepas pendakian Rinjani—bertemu wajah-wajah baru sambil mencoba berdamai dengan kenangan mendalam tentang Andini Hangura."
  },
  {
    id: 370, title: "When The Rain Meets Hema", author: "Wulan Nur Amalia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Black Swan Books", year: 2025, isbn: "978-623-819-075-5", pages: 296,
    price: 99000, discountPrice: null, stock: 30, soldCount: 3790, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Pelengkap semesta Bandung After Rain yang menyoroti sudut pandang serta pergulatan batin Hemachandra (Hema) selepas berpisah dengan Rania di kota Bandung."
  },
  {
    id: 371, title: "City of Ours", author: "Lilsunhc66",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "GagasMedia", year: 2023, isbn: "978-979-780-991-1", pages: 348,
    price: 99000, discountPrice: 84150, stock: 27, soldCount: 3940, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Model cantik Namira terbang ke London usai cintanya terhalang restu, lalu kembali bertemu teman masa kecilnya Rakhiel, seorang produser musik yang membantunya menemukan senyum dan warna baru di persimpangan cinta."
  },
  {
    id: 372, title: "Midnight in December", author: "Kith",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2024, isbn: "978-602-220-534-0", pages: 332,
    price: 99000, discountPrice: null, stock: 29, soldCount: 4180, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Kalisa Fidelya yang lelah oleh renggangnya hubungan jarak jauh dengan Malik dipertemukan dengan Bareska Harsachandra, penyiar radio kampus yang hangat—memaksa Kalisa mencari makna kata pulang yang sebenarnya."
  },
  {
    id: 373, title: "Autumn in Paris (Edisi 20 Tahun)", author: "Ilana Tan",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2026, isbn: "978-602-06-8120-7", pages: 272,
    price: 99000, discountPrice: null, stock: 0, soldCount: 410, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: true,
    poEstimate: "Periode PO: 28 Nov - 18 Des 2026 (Kirim 21 Des 2026)", poBonus: "Kata Pengantar Penulis + Pembatas Buku Resmi", poQuota: 60,
    description: "Edisi perayaan 20 tahun novel romantis ikonik tentang Tara Dupont yang mencintai Paris dan musim gugur serta Tatsuya Fujisawa yang menyimpan rahasia masa lalu di balik pertemuan tak terduga mereka."
  },
  {
    id: 374, title: "Tuhan, Maaf Aku Lelah", author: "Helobagas",
    category: "Pengembangan Diri", subcategory: "Refleksi & Spiritualitas",
    publisher: "Gramedia", year: 2026, isbn: "978-602-06-8134-4", pages: 216,
    price: 89000, discountPrice: null, stock: 0, soldCount: 365, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: true,
    poEstimate: "Periode PO: 1 - 12 Des 2026 (Kirim 16 Des 2026)", poBonus: "Kartu Doa & Kutipan Reflektif", poQuota: 50,
    description: "Bacaan reflektif tentang rasa penat dan gelisah manusia menjalani hiruk-pikuk dunia, mengajak pembaca menata kembali niat serta menyambungkan hati kepada Sang Pencipta."
  },
  {
    id: 375, title: "Snowball's Chance", author: "John Reed",
    category: "Fiksi & Sastra", subcategory: "Sastra Terjemahan & Satir",
    publisher: "Sigma", year: 2026, isbn: "978-623-891-402-9", pages: 192,
    price: 92000, discountPrice: null, stock: 0, soldCount: 220, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: true,
    poEstimate: "Periode PO: 27 Nov - 6 Des 2026 (Kirim 10 Des 2026)", poBonus: "Pembatas Buku Ilustrasi Satir", poQuota: 40,
    description: "Sekuel satir tajam sebagai respons atas Animal Farm karya George Orwell, berlatar kembalinya Snowball memperkenalkan perdagangan bebas dan konsumerisme hingga mengubah peternakan menjadi Animal Fair."
  },
  {
    id: 376, title: "Seri Vampir", author: "Ziggy Zezsyazeoviennazabrizkie",
    category: "Fiksi & Sastra", subcategory: "Fantasi & Surealis",
    publisher: "Kepustakaan Populer Gramedia", year: 2026, isbn: "978-623-134-418-6", pages: 248,
    price: 95000, discountPrice: null, stock: 0, soldCount: 295, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: true,
    poEstimate: "Periode PO: 27 Nov - 6 Des 2026 (Kirim 10 Des 2026)", poBonus: "Pembatas Buku & Stiker Ilustrasi KPG", poQuota: 45,
    description: "Fiksi fantasi surealis khas Ziggy tentang Archie yang menerima Batu Darah dari seorang siswi baru, menyeretnya ke dalam dunia vampir dan petualangan lintas waktu penuh teka-teki."
  },
  {
    id: 377, title: "Rumor Has It", author: "Noey",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2026, isbn: "978-623-984-301-4", pages: 320,
    price: 99000, discountPrice: null, stock: 0, soldCount: 380, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: false, isNewArrival: true, isPromo: false, isPreOrder: true,
    poEstimate: "Periode PO: Batch Desember 2026 (Kirim 20 Des 2026)", poBonus: "Photo Card Nevan & Agatha + Pembatas Buku", poQuota: 55,
    description: "Agatha Bellen, penulis thriller anti-romantis, dipaksa menulis novel romansa demi menghindari denda 200 juta dan menjadikan siswa baru Nevan Arnault sebagai model inspirasinya hingga rumor masa lalu kembali menghantui."
  },
  {
    id: 378, title: "A Piece of Tale", author: "Noveni Adelia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2023, isbn: "978-623-984-179-9", pages: 312,
    price: 99000, discountPrice: null, stock: 26, soldCount: 3420, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Novel romansa remaja karya Noveni Adelia yang mengeksplorasi kehangatan mencintai dan kepedihan kehilangan melalui kisah A Tale of Love dan A Tale of Loss bernuansa puitis."
  },
  {
    id: 379, title: "Hi Berlin 1998", author: "Wahyuni Albiy",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Cloudbooks Publishing", year: 2024, isbn: "978-623-851-058-4", pages: 328,
    price: 99000, discountPrice: 84150, stock: 28, soldCount: 3760, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Sakeza Labiru Boediman memegang teguh prinsip hanya ingin pasangan seumuran atau lebih tua, hingga ia justru terpikat oleh Jan Adam, pemuda blasteran Jerman yang lebih muda darinya."
  },
  {
    id: 380, title: "Berpayung Tuhan", author: "Jaquenza Eden",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Media Cakrawala", year: 2025, isbn: "978-623-984-289-5", pages: 324,
    price: 99000, discountPrice: 89100, stock: 31, soldCount: 4120, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Khalil Syailendra (26) tertekan oleh kegagalan dan ekspektasi keluarga hingga mengakhiri hidupnya, lalu terjebak di ruangan putih menyaksikan kilas balik hidup yang menyingkap luka mendalam bagi orang-orang terkasih."
  },
  {
    id: 381, title: "Bermuara Tuhan", author: "Jaquenza Eden",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2025, isbn: "978-623-984-295-6", pages: 304,
    price: 99000, discountPrice: null, stock: 27, soldCount: 3580, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Karya fiksi reflektif bernuansa spiritual karya Jaquenza Eden tentang perjalanan batin manusia mencari makna hidup, ketenangan, dan kepasrahan kepada Sang Pencipta."
  },
  {
    id: 382, title: "Hall of Friends", author: "Nadia Ristivani",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2025, isbn: "978-602-220-561-6", pages: 336,
    price: 99000, discountPrice: 84150, stock: 32, soldCount: 4290, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Mengangkat kisah cinta lama yang kembali berkelindan ketika para sahabat telah memasuki fase kehidupan dewasa, membawa konflik jujur dan hangat khas Nadia Ristivani."
  },
  {
    id: 383, title: "About You", author: "Visya Nabila",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Cloudbooks Publishing", year: 2024, isbn: "978-623-851-049-2", pages: 316,
    price: 99000, discountPrice: null, stock: 29, soldCount: 3840, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Gavesha (Asha) dan Bryan, dua penggemar musik yang jatuh cinta pada pandangan pertama karena selera lagu yang sama, memulai kisah manis penuh perjuangan Bryan memenangkan hati Asha."
  },
  {
    id: 384, title: "About Us", author: "Visya Nabila",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Cloudbooks Publishing", year: 2025, isbn: "978-623-851-081-2", pages: 328,
    price: 99000, discountPrice: 84150, stock: 30, soldCount: 4050, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: true, isPreOrder: false,
    description: "Kelanjutan kisah Asha dan Bryan selepas lamaran di London ketika hubungan mereka merenggang akibat ego dan komunikasi, memaksa Bryan berjuang merebut kembali kepercayaan Asha."
  },
  {
    id: 385, title: "Dia Aurora", author: "Nurwina Sari",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Romancious", year: 2022, isbn: "978-623-310-081-6", pages: 364,
    price: 99000, discountPrice: null, stock: 31, soldCount: 4620, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Bagian semesta Dia Angkasa tentang Aurora si gadis bandana biru yang berjuang menghadapi trauma kehilangan Angkasa dua tahun lalu, hingga bertemu senior misterius dengan nama panggilan yang sama."
  },
  {
    id: 386, title: "Dia Bara", author: "Nurwina Sari",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Romancious", year: 2023, isbn: "978-623-310-169-1", pages: 348,
    price: 99000, discountPrice: 84150, stock: 28, soldCount: 4190, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Cerita romansa remaja dalam semesta Nurwina Sari yang menyoroti karakter Bara menghadapi dinamika emosi, perjuangan hidup, kehilangan, serta keberanian membangun komitmen."
  },
  {
    id: 387, title: "Dia Razi", author: "Nurwina Sari",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Romancious", year: 2024, isbn: "978-623-310-229-2", pages: 340,
    price: 99000, discountPrice: null, stock: 27, soldCount: 3910, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Mengisahkan Razi yang berprinsip enggan berpacaran agar fokus pada cita-cita dan hobi basketnya, sampai kehadiran Aruna—gadis pencinta basket—perlahan menggoyahkan pendiriannya."
  },
  {
    id: 388, title: "Ketua Ekskul", author: "Michel NF",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Romancious", year: 2022, isbn: "978-623-310-108-0", pages: 320,
    price: 95000, discountPrice: null, stock: 25, soldCount: 3640, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Perseteruan Caca dan Ali sejak SMP berlanjut di SMA saat keduanya sama-sama terpilih menjadi ketua ekstrakurikuler PMR dan Pramuka sehingga terpaksa sering bekerja sama."
  },
  {
    id: 389, title: "Endless Love", author: "Nindya Ivana",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Loveable", year: 2024, isbn: "978-623-310-241-4", pages: 332,
    price: 99000, discountPrice: 84150, stock: 29, soldCount: 3980, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Setelah hubungannya dengan Gaharvian kandas di tahun keempat, Sherena perlahan bangkit bersama Alfakar—hingga masa lalu kembali menuntut Sherena memilih antara luka lama atau lembaran baru."
  },
  {
    id: 390, title: "Eternal Love", author: "Nindya Ivana",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Rainbook Publishing", year: 2025, isbn: "978-623-872-041-5", pages: 344,
    price: 99000, discountPrice: null, stock: 30, soldCount: 3720, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: true, isPromo: false, isPreOrder: false,
    description: "Dyaksa Rajaswara tetap memercayai cinta abadi meski orang tuanya bercerai, hingga kesetiaannya tujuh tahun kepada Ansara runtuh dan mempertemukannya dengan Malea Trisella yang juga sedang terluka."
  },
  {
    id: 391, title: "Marveluna", author: "ItaKrn",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Akad Publishing", year: 2022, isbn: "978-623-984-101-0", pages: 356,
    price: 99000, discountPrice: 84150, stock: 28, soldCount: 4410, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Bagian Diamond Gang Series tentang Marvel Algara yang dididik keras demi bisnis keluarga padahal bermimpi menjadi pilot, menemukan warna hidup lewat persahabatan bersama Canva dan Aluna Marcella."
  },
  {
    id: 392, title: "Diary of Canva", author: "ItaKrn",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Akad Publishing", year: 2022, isbn: "978-623-984-119-5", pages: 288,
    price: 95000, discountPrice: null, stock: 26, soldCount: 3940, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Menghadirkan catatan harian biru milik Canva Narendra yang mencurahkan suka, duka, serta beban hidupnya dalam diam demi menjaga kebahagiaan orang-orang di sekelilingnya."
  },
  {
    id: 393, title: "Rotasi Dunia Reiji", author: "ItaKrn",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Akad Publishing", year: 2023, isbn: "978-623-984-158-4", pages: 344,
    price: 99000, discountPrice: null, stock: 25, soldCount: 3510, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Reiji, mahasiswa anggota band kampus yang kaku dan bekerja keras menghidupi adiknya dari keluarga broken home, mendadak kedatangan Aeris si mahasiswi baru ceplas-ceplos yang mengubah dunianya."
  },
  {
    id: 394, title: "Kota Para Pecundang", author: "ItaKrn, Erisca Febriani, Noveni Adelia",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Akad Publishing", year: 2023, isbn: "978-623-984-171-3", pages: 276,
    price: 95000, discountPrice: 80750, stock: 27, soldCount: 3820, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Antologi tiga kisah tentang ketakutan, trauma, dan penyesalan manusia dari ItaKrn, Erisca Febriani, serta Noveni Adelia—termasuk kisah Marvin Algara menghadapi karma masa lalunya."
  },
  {
    id: 395, title: "Tongkrongan 55", author: "ItaKrn",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Akad Publishing", year: 2024, isbn: "978-623-984-224-6", pages: 264,
    price: 92000, discountPrice: null, stock: 24, soldCount: 3180, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Novelet tentang Aksara Demario dan kawan-kawan komunitas seni Tongkrongan 55 yang memperjuangkan passion berkarya sambil menghadapi konflik keluarga serta kisah cinta remaja."
  },
  {
    id: 396, title: "Alive", author: "ItaKrn",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Akad Publishing", year: 2024, isbn: "978-623-984-247-5", pages: 300,
    price: 98000, discountPrice: null, stock: 26, soldCount: 3490, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Pelengkap semesta Diary of Canva yang menyoroti fase penerimaan diri dan keteguhan bertahan hidup selepas melewati badai luka serta kehilangan mendalam."
  },
  {
    id: 397, title: "Girls Written By", author: "Skysphire",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2023, isbn: "978-602-220-514-2", pages: 240,
    price: 95000, discountPrice: null, stock: 27, soldCount: 3670, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan kisah fiksi karya Skysphire yang menyoroti sudut pandang perempuan dalam menghadapi dinamika percintaan, luka emosional, serta proses pendewasaan diri."
  },
  {
    id: 398, title: "Bandara, Stasiun, dan Tahun-Tahun Setelahnya", author: "Skysphire",
    category: "Novel", subcategory: "Adaptasi Alternative Universe (AU)",
    publisher: "Bukune", year: 2024, isbn: "978-602-220-542-5", pages: 312,
    price: 99000, discountPrice: 84150, stock: 31, soldCount: 4180, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Novel karya Skysphire tentang perjalanan hidup, perpisahan, pertemuan kembali di persimpangan waktu, dan perubahan makna rumah serta tempat singgah seiring berjalannya tahun."
  },
  {
    id: 399, title: "Summer in Seoul", author: "Ilana Tan",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2006, isbn: "978-979-22-2158-9", pages: 280,
    price: 89000, discountPrice: null, stock: 30, soldCount: 6240, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Pembuka Tetralogi Empat Musim tentang Jung Tae Woo, penyanyi muda Korea yang menyendiri selama empat tahun, dan Sandy, gadis Indonesia-Korea yang mengenali jati dirinya di musim panas Seoul."
  },
  {
    id: 400, title: "Winter in Tokyo", author: "Ilana Tan",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2008, isbn: "978-979-22-3766-5", pages: 320,
    price: 92000, discountPrice: 78200, stock: 32, soldCount: 6510, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Ishida Keiko di Tokyo bertemu tetangga barunya Nishimura Kazuto yang baru pulang dari New York, merajut kehangatan musim dingin di tengah bayang-bayang masa lalu."
  },
  {
    id: 401, title: "Spring in London", author: "Ilana Tan",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2010, isbn: "978-979-22-5638-3", pages: 272,
    price: 89000, discountPrice: null, stock: 28, soldCount: 5890, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Penutup Tetralogi Empat Musim berlatar musim semi London tentang fotografer Indonesia Danny Wibisono dan balerina muda Chloe Madison di tengah kesalahpahaman dan romansa hangat."
  },
  {
    id: 402, title: "Sunshine Becomes You", author: "Ilana Tan",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2012, isbn: "978-979-22-7992-4", pages: 432,
    price: 99000, discountPrice: null, stock: 29, soldCount: 6120, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Pianis ternama Alex Hirano di New York tanpa sengaja cedera karena penari kontemporer Mia Trent, memicu kedekatan unik di tengah konflik keluarga dan karier musik mereka."
  },
  {
    id: 403, title: "When the Sky is Blooming", author: "Ilana Tan",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2024, isbn: "978-602-06-7682-1", pages: 320,
    price: 105000, discountPrice: 89250, stock: 33, soldCount: 4780, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Novel comeback Ilana Tan berlatar Korea Selatan tentang aktris So-ra yang tengah diterpa kecaman publik serta Jun yang berjuang menyelesaikan kekacauan di balik hubungan rumit mereka."
  },
  {
    id: 404, title: "A Very Yuppy Wedding", author: "Ika Natassa",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2007, isbn: "978-979-22-3048-2", pages: 272,
    price: 89000, discountPrice: null, stock: 24, soldCount: 4520, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Andrea, bankir muda workaholic berusia 29 tahun, menata ulang prioritas hidup dan kariernya menjelang pernikahan dengan Adjie di tengah dinamika dunia kerja urban Jakarta."
  },
  {
    id: 405, title: "Divortiare", author: "Ika Natassa",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2008, isbn: "978-979-22-4152-5", pages: 312,
    price: 95000, discountPrice: null, stock: 26, soldCount: 5140, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Alexandra menghadapi pahitnya perceraian dari suaminya Beno, namun takdir justru berkali-kali mempertemukan kembali mantan pasangan tersebut dalam situasi yang menguji hati."
  },
  {
    id: 406, title: "Underground", author: "Ika Natassa",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2010, isbn: "978-979-22-5582-9", pages: 336,
    price: 95000, discountPrice: null, stock: 23, soldCount: 3890, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Berlatar industri hiburan dan stasiun musik Amerika Serikat, mengikuti empat profesional muda—Liv, Stefan, Gavin, dan Claire—dengan ambisi, intrik, dan kerapuhan di balik gemerlap layar."
  },
  {
    id: 407, title: "Antologi Rasa", author: "Ika Natassa",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2011, isbn: "978-979-22-7209-3", pages: 340,
    price: 99000, discountPrice: 84150, stock: 31, soldCount: 6410, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Persahabatan empat bankir—Harris, Keara, Ruly, dan Ian—yang diuji cinta bertepuk sebelah tangan ketika perasaan terpendam perlahan meretakkan batas persahabatan."
  },
  {
    id: 408, title: "Twivortiare", author: "Ika Natassa",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2012, isbn: "978-979-22-8678-6", pages: 296,
    price: 95000, discountPrice: null, stock: 29, soldCount: 5980, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Ditulis dalam format cuitan linimasa Twitter tentang pernikahan kilat dan perceraian bankir Alexandra serta dokter bedah Beno yang masih saling terikat satu sama lain."
  },
  {
    id: 409, title: "Twivortiare 2", author: "Ika Natassa",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2014, isbn: "978-602-03-0762-6", pages: 368,
    price: 99000, discountPrice: null, stock: 27, soldCount: 5410, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kelanjutan kisah Alexandra dan Beno dalam menguji apakah lembaran baru benar-benar dapat dibangun setelah pernah gagal mempertahankan pernikahan sebelumnya."
  },
  {
    id: 410, title: "Critical Eleven", author: "Ika Natassa",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2015, isbn: "978-602-03-1892-9", pages: 344,
    price: 99000, discountPrice: 84150, stock: 34, soldCount: 7320, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Ale dan Anya bertemu di penerbangan Jakarta–Sydney lalu menikah singkat, sebelum tragedi besar mengguncang rumah tangga mereka layaknya sebelas menit paling kritis dalam penerbangan."
  },
  {
    id: 411, title: "Sementara, Selamanya", author: "Ika Natassa",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2020, isbn: "978-602-06-4418-9", pages: 216,
    price: 85000, discountPrice: null, stock: 25, soldCount: 4120, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Diangkat dari miniseri berjudul sama tentang pasangan suami istri Zara dan Saka yang diuji jarak fisik selama pandemi di tengah kesibukan profesi medis dan kreatif."
  },
  {
    id: 412, title: "Heartbreak Motel", author: "Ika Natassa",
    category: "Novel", subcategory: "Viral Instagram & Bookstagram",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-602-06-5948-0", pages: 400,
    price: 108000, discountPrice: 91800, stock: 32, soldCount: 6280, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Aktris papan atas Ava kerap menyepi ke motel terpencil demi menepi dari sorotan palsu industri hiburan, hingga dipertemukan dengan pria biasa yang mencintainya tanpa memandang ketenaran."
  },
  {
    id: 413, title: "Serendipity", author: "Erisca Febriani",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Coconut Books", year: 2016, isbn: "978-602-6940-54-4", pages: 404,
    price: 95000, discountPrice: null, stock: 28, soldCount: 4890, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Rani bekerja paruh waktu sebagai pelayan kafe demi melunasi utang mendiang ayahnya, sambil menghadapi pengucilan di sekolah serta hubungan rumit dengan mantan pacar dan siswa baru misterius."
  },
  {
    id: 414, title: "Hello Salma", author: "Erisca Febriani",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Coconut Books", year: 2018, isbn: "978-602-5508-45-5", pages: 392,
    price: 99000, discountPrice: null, stock: 30, soldCount: 5410, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Sekuel Dear Nathan saat hubungan Nathan dan Salma putus akibat tekanan keluarga Salma, memaksa keduanya menghadapi depresi, pertemuan baru dengan Rebecca, dan arti saling mendukung."
  },
  {
    id: 415, title: "Di Bawah Umur", author: "Erisca Febriani",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Coconut Books", year: 2020, isbn: "978-623-7439-14-1", pages: 368,
    price: 95000, discountPrice: 80750, stock: 26, soldCount: 4230, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Remaja berandalan bernama Lana berubah sejak jatuh cinta pada siswi pindahan Larissa, namun hubungan mereka diuji kenakalan remaja serta kesalahan fatal yang mengancam masa depan."
  },
  {
    id: 416, title: "Dear Nathan: Thank You Salma", author: "Erisca Febriani",
    category: "Novel", subcategory: "Adaptasi Wattpad & Fiksi Populer",
    publisher: "Best Media", year: 2021, isbn: "978-623-6940-08-2", pages: 380,
    price: 99000, discountPrice: null, stock: 29, soldCount: 5120, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Penutup trilogi Dear Nathan yang menyoroti pendewasaan Nathan dan Salma di dunia aktivisme kampus ketika idealisme dan konflik eksternal menguji keutuhan cinta mereka."
  },
  {
    id: 417, title: "Geez & Ann #2", author: "Rintik Sedu",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "GagasMedia", year: 2017, isbn: "978-979-780-914-0", pages: 272,
    price: 89000, discountPrice: null, stock: 28, soldCount: 5190, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kelanjutan kisah Geez dan Ann ketika jarak, kesibukan masing-masing, serta perbedaan prioritas hidup mulai membuat komitmen di usia muda semakin pelik."
  },
  {
    id: 418, title: "Buku Rahasia Geez", author: "Rintik Sedu",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "GagasMedia", year: 2018, isbn: "978-979-780-926-3", pages: 224,
    price: 85000, discountPrice: null, stock: 25, soldCount: 4620, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Sudut pandang lain dari semesta Geez & Ann yang membuka isi hati, rahasia, dan alasan di balik setiap keputusan sulit yang diambil oleh Geez."
  },
  {
    id: 419, title: "Geez & Ann #3", author: "Rintik Sedu",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "GagasMedia", year: 2020, isbn: "978-979-780-962-1", pages: 284,
    price: 92000, discountPrice: null, stock: 27, soldCount: 4840, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Babak penutup dari perjalanan panjang hubungan romansa dan proses pendewasaan diri antara Geez dan Ann."
  },
  {
    id: 420, title: "Masih Ingatkah Kau Jalan Pulang", author: "Rintik Sedu & Sapardi Djoko Damono",
    category: "Fiksi & Sastra", subcategory: "Viral Instagram & Bookstagram",
    publisher: "Gramedia Pustaka Utama", year: 2020, isbn: "978-602-06-4475-2", pages: 120,
    price: 78000, discountPrice: 66300, stock: 31, soldCount: 5790, addedDate: "2026-12-05",
    image: "auto", isFeatured: true, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Kolaborasi sastra lintas generasi antara Rintik Sedu dan penyair Sapardi Djoko Damono berupa puisi, prosa, dan ilustrasi tentang kerinduan, rumah, serta perjalanan pulang."
  },
  {
    id: 421, title: "Buku Minta Disayang", author: "Rintik Sedu",
    category: "Pengembangan Diri", subcategory: "Viral Instagram & Bookstagram",
    publisher: "GagasMedia", year: 2021, isbn: "978-979-780-974-4", pages: 184,
    price: 82000, discountPrice: null, stock: 29, soldCount: 4950, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Buku prosa dan validasi emosi untuk pembaca yang merasa lelah menghadapi hidup, mengingatkan bahwa setiap perasaan berhak didengar dan diri sendiri layak disayang."
  },
  {
    id: 422, title: "The Book of Almost", author: "Brian Khrisna",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Mediakita", year: 2018, isbn: "978-979-794-576-3", pages: 236,
    price: 84000, discountPrice: null, stock: 28, soldCount: 5210, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan cerita dan refleksi tentang hubungan yang serba hampir—hampir bersama, hampir memiliki, namun harus kandas sebelum benar-benar dimulai."
  },
  {
    id: 423, title: "Kudasai", author: "Brian Khrisna",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Mediakita", year: 2019, isbn: "978-979-794-598-5", pages: 296,
    price: 89000, discountPrice: null, stock: 26, soldCount: 4690, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Novel berlatar budaya populer Jepang yang memadukan humor khas anak muda dan luka romansa yang getir namun menghangatkan hati."
  },
  {
    id: 424, title: "Museum of Broken Heart", author: "Brian Khrisna",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Mediakita", year: 2020, isbn: "978-979-794-614-2", pages: 248,
    price: 88000, discountPrice: 74800, stock: 30, soldCount: 5340, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Antologi fiksi pendek yang memotret kepedihan patah hati manusia melalui kisah benda-benda peninggalan masa lalu yang tersimpan di sebuah museum kenangan."
  },
  {
    id: 425, title: "Parable", author: "Brian Khrisna",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Mediakita", year: 2021, isbn: "978-979-794-642-5", pages: 416,
    price: 105000, discountPrice: null, stock: 27, soldCount: 4820, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Novel fiksi penuh teka-teki tentang persahabatan, pencarian jati diri, dan sisi kehidupan orang-orang yang kerap dipandang sebelah mata."
  },
  {
    id: 426, title: "Ninevelove", author: "J.S. Khairen",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2016, isbn: "978-602-03-3124-9", pages: 312,
    price: 89000, discountPrice: null, stock: 24, soldCount: 4120, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Novel romansa perdana J.S. Khairen dengan dinamika benci jadi cinta yang dipadukan bersama konflik sosial serta realitas kehidupan anak muda."
  },
  {
    id: 427, title: "Rinduku Sederas Hujan Sore Itu", author: "J.S. Khairen",
    category: "Novel", subcategory: "Romansa & Kehidupan",
    publisher: "Gramedia Pustaka Utama", year: 2017, isbn: "978-602-03-7891-6", pages: 232,
    price: 82000, discountPrice: null, stock: 25, soldCount: 4410, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: false, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Kumpulan cerita pendek, prosa, dan kutipan tentang hujan serta kenangan yang juga memuat gagasan fiksi spekulatif pemindahan ibu kota Nusantara."
  },
  {
    id: 428, title: "Kami (Bukan) Jongos Berdasi", author: "J.S. Khairen",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2019, isbn: "978-602-06-3521-7", pages: 360,
    price: 99000, discountPrice: null, stock: 29, soldCount: 5380, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Lanjutan semesta anak kampus UDEL yang menyoroti idealisme mahasiswa, realitas dunia kerja setelah lulus, serta kritik tajam terhadap kondisi sosial-ekonomi."
  },
  {
    id: 429, title: "Kado Terbaik", author: "J.S. Khairen",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Grasindo", year: 2022, isbn: "978-602-05-2914-1", pages: 328,
    price: 98000, discountPrice: 83300, stock: 31, soldCount: 5190, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: true, isPreOrder: false,
    description: "Novel emosional karya J.S. Khairen tentang perjalanan tokohnya menemukan makna hidup sesungguhnya serta hadiah tak terduga di tengah kekosongan hidup."
  },
  {
    id: 430, title: "Bungkam Suara", author: "J.S. Khairen",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Grasindo", year: 2023, isbn: "978-602-05-3056-7", pages: 352,
    price: 99000, discountPrice: null, stock: 28, soldCount: 4720, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Novel ketegangan dan misteri berlatar negara fiktif yang mengangkat isu psikologis seseorang yang terjebak kebisuan dan berjuang menyuarakan kebenaran."
  },
  {
    id: 431, title: "Fakir Asmara", author: "J.S. Khairen",
    category: "Novel", subcategory: "Viral TikTok & BookTok Indonesia",
    publisher: "Gramedia Pustaka Utama", year: 2022, isbn: "978-602-06-6312-8", pages: 304,
    price: 95000, discountPrice: null, stock: 27, soldCount: 4460, addedDate: "2026-12-05",
    image: "auto", isFeatured: false, isRecommended: true, isBestSeller: true, isNewArrival: false, isPromo: false, isPreOrder: false,
    description: "Bagian seri Kami (Bukan) yang menyoroti sosok dosen inspiratif Kampus UDEL sebagai tempat pelarian dan penguat bagi para mahasiswa yang dilanda patah hati."
  }
];
